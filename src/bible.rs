use std::sync::OnceLock;

use serde::{Deserialize, Serialize};

const BIBLE_JSON: &str = include_str!("../database/data/bsb-bible.json");

static BIBLE: OnceLock<Bible> = OnceLock::new();

#[derive(Debug, Clone, Deserialize)]
pub struct Bible {
    pub translation: String,
    pub books: Vec<Book>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Book {
    pub slug: String,
    pub name: String,
    pub chapters: Vec<Chapter>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Chapter {
    pub number: i64,
    pub verses: Vec<Verse>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Verse {
    pub number: i64,
    pub text: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct BookSummary {
    pub slug: String,
    pub name: String,
    pub chapters: usize,
}

pub fn bible() -> laravel::Result<&'static Bible> {
    if let Some(bible) = BIBLE.get() {
        return Ok(bible);
    }

    let parsed: Bible = serde_json::from_str(BIBLE_JSON).map_err(|error| laravel::Error::msg(error.to_string()))?;
    Ok(BIBLE.get_or_init(|| parsed))
}

pub fn books() -> laravel::Result<Vec<BookSummary>> {
    Ok(bible()?
        .books
        .iter()
        .map(|book| BookSummary {
            slug: book.slug.clone(),
            name: book.name.clone(),
            chapters: book.chapters.len(),
        })
        .collect())
}

pub fn book(slug: &str) -> laravel::Result<Option<&'static Book>> {
    Ok(bible()?.books.iter().find(|book| book.slug == slug))
}

pub fn chapter(slug: &str, number: i64) -> laravel::Result<Option<(&'static Book, &'static Chapter)>> {
    let Some(book) = book(slug)? else {
        return Ok(None);
    };

    Ok(book
        .chapters
        .iter()
        .find(|chapter| chapter.number == number)
        .map(|chapter| (book, chapter)))
}

pub fn verse(
    slug: &str,
    chapter_number: i64,
    verse_number: i64,
) -> laravel::Result<Option<(&'static Book, &'static Verse)>> {
    let Some((book, chapter)) = chapter(slug, chapter_number)? else {
        return Ok(None);
    };

    Ok(chapter
        .verses
        .iter()
        .find(|verse| verse.number == verse_number)
        .map(|verse| (book, verse)))
}

pub fn surrounding_verses(
    book_name: &str,
    chapter_number: i64,
    verse_start: i64,
    verse_end: i64,
    radius: i64,
) -> laravel::Result<Vec<Verse>> {
    let Some(book) = bible()?.books.iter().find(|book| book.name == book_name) else {
        return Ok(Vec::new());
    };
    let Some(chapter) = book.chapters.iter().find(|chapter| chapter.number == chapter_number) else {
        return Ok(Vec::new());
    };

    let start = (verse_start - radius).max(1);
    let end = verse_end + radius;

    Ok(chapter
        .verses
        .iter()
        .filter(|verse| verse.number >= start && verse.number <= end)
        .cloned()
        .collect())
}

pub fn book_slug(book_name: &str) -> String {
    book_name.to_lowercase().replace(' ', "-")
}
