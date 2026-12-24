use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::passages;

#[laravel::query]
pub struct ContemplationQuery {
    passage: Option<String>,
}

pub async fn show(Query(query): Query<ContemplationQuery>) -> laravel::Result<Page> {
    let passage = passages::contemplation(query.passage.as_deref())?;

    Ok(inertia::render("Contemplate", props! { passage }))
}
