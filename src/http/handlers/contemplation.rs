use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::passages;

pub async fn show(session: Session) -> laravel::Result<Page> {
    let theme = passages::normalize_theme(session.get::<String>("theme").as_deref());
    let passage = passages::verse_of_the_day(theme)?;

    Ok(inertia::render("Contemplate", props! { passage, theme }))
}
