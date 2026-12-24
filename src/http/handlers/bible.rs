use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::bible;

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

pub async fn show_chapter(Params((slug, chapter)): Params<(String, i64)>) -> laravel::Result<Page> {
    let (book, chapter) = bible::chapter(&slug, chapter)?.or_abort(404)?;
    let translation = bible::bible()?.translation.clone();
    let previous = (chapter.number > 1).then_some(chapter.number - 1);
    let next = (chapter.number < book.chapters.len() as i64).then_some(chapter.number + 1);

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
        },
    ))
}
