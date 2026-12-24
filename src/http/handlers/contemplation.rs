use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::{AtlasMoment, Passage};
use crate::passages;
use crate::visitor;

pub async fn show(session: Session) -> laravel::Result<Page> {
    let theme = passages::normalize_theme(session.get::<String>("theme").as_deref());
    let passage = passages::verse_of_the_day(theme)?;
    let saved = match &passage {
        Some(passage) => is_saved(&session, &passage.slug).await?,
        None => false,
    };

    Ok(inertia::render("Contemplate", props! { passage, theme, saved }))
}

async fn is_saved(session: &Session, slug: &str) -> laravel::Result<bool> {
    let Some(passage) = Passage::query().filter(Passage::slug.eq(slug)).first().await? else {
        return Ok(false);
    };

    Ok(AtlasMoment::query()
        .filter(AtlasMoment::visitor_key.eq(visitor::id(session)) & AtlasMoment::passage_id.eq(passage.id))
        .first()
        .await?
        .is_some())
}
