use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::passages;

#[laravel::input]
#[validate(anyone)]
pub struct UpdateSettings {
    #[validate(required, one_of(["all", "stillness", "rest", "peace", "waiting"]))]
    theme: String,
}

pub async fn show(session: Session) -> laravel::Result<Page> {
    let theme = passages::normalize_theme(session.get::<String>("theme").as_deref());
    let themes = passages::THEMES;

    Ok(inertia::render("Settings", props! { theme, themes }))
}

pub async fn update(session: Session, Valid(input): Valid<UpdateSettings>) -> laravel::Result<Redirect> {
    session.put("theme", passages::normalize_theme(Some(&input.theme)));

    Ok(Redirect::to("/").with("status", "Theme saved."))
}
