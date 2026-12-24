use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::models::AtlasMoment;
use crate::visitor;

pub async fn show(session: Session) -> laravel::Result<Page> {
    let visitor_key = visitor::id(&session);
    let moments = AtlasMoment::query()
        .filter(AtlasMoment::visitor_key.eq(&visitor_key))
        .order_by(AtlasMoment::saved_at.desc())
        .get()
        .await?;

    Ok(inertia::render("Atlas", props! { moments }))
}
