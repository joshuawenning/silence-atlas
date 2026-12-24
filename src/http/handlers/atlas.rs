use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;
use serde::Serialize;

use crate::models::{AtlasMoment, Passage};
use crate::visitor;

#[derive(Serialize)]
struct SavedMoment {
    id: u64,
    reference: String,
    verse_text: String,
    saved_at: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct SaveMoment {
    #[validate(required, exists(Passage::slug))]
    slug: String,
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
        .map(|moment| SavedMoment {
            id: moment.id,
            reference: moment.passage.reference.clone(),
            verse_text: moment.passage.verse_text.clone(),
            saved_at: moment.saved_at.to_string(),
        })
        .collect();

    Ok(inertia::render("Atlas", props! { moments }))
}

pub async fn store(session: Session, Valid(input): Valid<SaveMoment>) -> laravel::Result<Redirect> {
    let visitor_key = visitor::id(&session);
    let passage = Passage::query()
        .filter(Passage::slug.eq(&input.slug))
        .first_or_fail()
        .await?;

    AtlasMoment::first_or_create(
        AtlasMoment::visitor_key.eq(&visitor_key) & AtlasMoment::passage_id.eq(passage.id),
        create!(AtlasMoment {
            visitor_key,
            passage_id: passage.id,
            verse_number: passage.verse_start,
            saved_at: laravel::now(),
            ..
        }),
    )
    .await?;

    Ok(Redirect::to("/").with("status", "Verse saved."))
}

pub async fn destroy(session: Session, Valid(input): Valid<SaveMoment>) -> laravel::Result<Redirect> {
    let visitor_key = visitor::id(&session);
    let passage = Passage::query()
        .filter(Passage::slug.eq(&input.slug))
        .first_or_fail()
        .await?;

    if let Some(moment) = AtlasMoment::query()
        .filter(AtlasMoment::visitor_key.eq(&visitor_key) & AtlasMoment::passage_id.eq(passage.id))
        .first()
        .await?
    {
        moment.delete().await?;
    }

    Ok(Redirect::to("/").with("status", "Verse removed."))
}
