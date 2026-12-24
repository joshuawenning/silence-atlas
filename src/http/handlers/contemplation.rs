use laravel::inertia::{self, Page, props};

use crate::passages;

pub async fn show() -> laravel::Result<Page> {
    let passage = passages::verse_of_the_day()?;

    Ok(inertia::render("Contemplate", props! { passage }))
}
