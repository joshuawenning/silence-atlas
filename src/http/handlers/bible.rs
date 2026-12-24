use std::collections::BTreeMap;

use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::bible;
use crate::models::AtlasMoment;
use crate::visitor;

pub async fn index() -> laravel::Result<Page> {
    let books = bible::books()?;
    let translation = bible::bible()?.translation.clone();

    Ok(inertia::render("Bible/Index", props! { books, translation }))
}

pub async fn show_book(Params(slug): Params<String>) -> laravel::Result<Page> {
    let book = bible::book(&slug)?.or_abort(404)?;
    let translation = bible::bible()?.translation.clone();
    let chapters: Vec<i64> = book.chapters.iter().map(|chapter| chapter.number).collect();

    Ok(inertia::render(
        "Bible/Book",
        props! {
            translation,
            book => book.name.clone(),
            slug => book.slug.clone(),
            chapters,
        },
    ))
}

pub async fn show_chapter(session: Session, Params((slug, chapter)): Params<(String, i64)>) -> laravel::Result<Page> {
    let (book, chapter) = bible::chapter(&slug, chapter)?.or_abort(404)?;
    let translation = bible::bible()?.translation.clone();
    let previous = (chapter.number > 1).then_some(chapter.number - 1);
    let next = (chapter.number < book.chapters.len() as i64).then_some(chapter.number + 1);
    let (saved, highlights) = saved_verses(&session, &book.name, chapter.number).await?;

    Ok(inertia::render(
        "Bible/Chapter",
        props! {
            translation,
            book => book.name.clone(),
            slug => book.slug.clone(),
            chapter => chapter.number,
            verses => chapter.verses.clone(),
            previous,
            next,
            saved,
            highlights,
        },
    ))
}

async fn saved_verses(
    session: &Session,
    book: &str,
    chapter: i64,
) -> laravel::Result<(Vec<i64>, BTreeMap<i64, String>)> {
    let moments = AtlasMoment::query()
        .filter(AtlasMoment::visitor_key.eq(visitor::id(session)))
        .with(AtlasMoment::passage)
        .get()
        .await?;

    let mut saved = Vec::new();
    let mut highlights = BTreeMap::new();

    for moment in moments {
        if moment.passage.book != book || moment.passage.chapter != chapter {
            continue;
        }

        let verse_number = moment.verse_number.unwrap_or(moment.passage.verse_start);
        saved.push(verse_number);
        if let Some(highlight) = moment.highlight {
            highlights.insert(verse_number, highlight);
        }
    }

    Ok((saved, highlights))
}
