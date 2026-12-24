use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::Serialize;

use crate::bible;
use crate::models::{AtlasMoment, Passage};
use crate::visitor;

#[derive(Serialize)]
struct SavedMoment {
    id: u64,
    slug: String,
    reference: String,
    verse_text: String,
    highlight: Option<String>,
    saved_at: String,
    href: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct SaveMoment {
    #[validate(required_without_all(book_slug, chapter, verse), exists(Passage::slug))]
    slug: Option<String>,
    #[validate(required_without(slug))]
    book_slug: Option<String>,
    #[validate(required_without(slug), min_value(1))]
    chapter: Option<i64>,
    #[validate(required_without(slug), min_value(1))]
    verse: Option<i64>,
    #[validate(max_length(2000))]
    highlight: Option<String>,
}

pub async fn show(session: Session) -> laravel::Result<Page> {
    let visitor_key = visitor::id(&session);
    let moments = AtlasMoment::query()
        .filter(AtlasMoment::visitor_key.eq(&visitor_key))
        .with(AtlasMoment::passage)
        .order_by(AtlasMoment::saved_at.desc())
        .get()
        .await?;

    let moments: Vec<SavedMoment> = moments
        .into_iter()
        .map(|moment| {
            let verse_number = moment.verse_number.unwrap_or(moment.passage.verse_start);
            SavedMoment {
                id: moment.id,
                slug: moment.passage.slug.clone(),
                reference: moment.passage.reference.clone(),
                verse_text: moment.passage.verse_text.clone(),
                highlight: moment.highlight.clone(),
                saved_at: moment.saved_at.to_string(),
                href: format!(
                    "/bible/{}/{}#verse-{}",
                    bible::book_slug(&moment.passage.book),
                    moment.passage.chapter,
                    verse_number
                ),
            }
        })
        .collect();

    Ok(inertia::render("Atlas", props! { moments }))
}

pub async fn store(session: Session, Valid(input): Valid<SaveMoment>) -> laravel::Result<Redirect> {
    let visitor_key = visitor::id(&session);
    let (passage, verse_number) = resolve_passage(&input).await?;
    let highlight = kept_highlight(&passage, input.highlight.as_deref());

    let mut moment = AtlasMoment::first_or_create(
        AtlasMoment::visitor_key.eq(&visitor_key) & AtlasMoment::passage_id.eq(passage.id),
        create!(AtlasMoment {
            visitor_key,
            passage_id: passage.id,
            verse_number,
            highlight: highlight.clone(),
            saved_at: laravel::now(),
            ..
        }),
    )
    .await?;

    if moment.highlight != highlight {
        update!(moment { highlight }).await?;
    }

    Ok(Redirect::back().with("status", "Verse saved."))
}

pub async fn destroy(session: Session, Valid(input): Valid<SaveMoment>) -> laravel::Result<Redirect> {
    let visitor_key = visitor::id(&session);
    let Some(passage) = find_passage(&input).await? else {
        return Ok(Redirect::back().with("status", "Verse removed."));
    };

    if let Some(moment) = AtlasMoment::query()
        .filter(AtlasMoment::visitor_key.eq(&visitor_key) & AtlasMoment::passage_id.eq(passage.id))
        .first()
        .await?
    {
        let highlight = moment.highlight.clone();
        moment.delete().await?;
        inertia::flash("removed", passage.slug.clone())?;
        if let Some(highlight) = highlight {
            inertia::flash("removed_highlight", highlight)?;
        }
    }

    Ok(Redirect::back().with("status", "Verse removed."))
}

fn kept_highlight(passage: &Passage, highlight: Option<&str>) -> Option<String> {
    let highlight = highlight?.trim();
    if highlight.is_empty() || !passage.verse_text.contains(highlight) {
        return None;
    }

    Some(highlight.to_string())
}

async fn resolve_passage(input: &SaveMoment) -> laravel::Result<(Passage, i64)> {
    if let Some(slug) = input.slug.as_deref() {
        let passage = Passage::query().filter(Passage::slug.eq(slug)).first_or_fail().await?;
        let verse_number = passage.verse_start;
        return Ok((passage, verse_number));
    }

    let book_slug = input.book_slug.as_deref().or_abort(422)?;
    let chapter = input.chapter.or_abort(422)?;
    let verse_number = input.verse.or_abort(422)?;
    let (book, verse) = bible::verse(book_slug, chapter, verse_number)?.or_abort(404)?;

    if let Some(passage) = Passage::query()
        .filter(
            Passage::book.eq(&book.name)
                & Passage::chapter.eq(chapter)
                & Passage::verse_start.eq(verse_number)
                & Passage::verse_end.eq(verse_number),
        )
        .first()
        .await?
    {
        return Ok((passage, verse_number));
    }

    let slug = format!("{}-{}-{}", book.slug, chapter, verse_number);
    let translation = bible::bible()?.translation.clone();
    let passage = Passage::first_or_create(
        Passage::slug.eq(&slug),
        create!(Passage {
            reference: format!("{} {}:{}", book.name, chapter, verse_number),
            book: book.name.clone(),
            chapter,
            verse_start: verse_number,
            verse_end: verse_number,
            translation,
            verse_text: verse.text.clone(),
            passage_text: verse.text.clone(),
            ..
        }),
    )
    .await?;

    Ok((passage, verse_number))
}

async fn find_passage(input: &SaveMoment) -> laravel::Result<Option<Passage>> {
    if let Some(slug) = input.slug.as_deref() {
        return Passage::query().filter(Passage::slug.eq(slug)).first().await;
    }

    let book_slug = input.book_slug.as_deref().or_abort(422)?;
    let chapter = input.chapter.or_abort(422)?;
    let verse_number = input.verse.or_abort(422)?;
    let (book, _) = bible::verse(book_slug, chapter, verse_number)?.or_abort(404)?;

    if let Some(passage) = Passage::query()
        .filter(
            Passage::book.eq(&book.name)
                & Passage::chapter.eq(chapter)
                & Passage::verse_start.eq(verse_number)
                & Passage::verse_end.eq(verse_number),
        )
        .first()
        .await?
    {
        return Ok(Some(passage));
    }

    let slug = format!("{}-{}-{}", book.slug, chapter, verse_number);
    Passage::query().filter(Passage::slug.eq(&slug)).first().await
}
