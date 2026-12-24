use laravel::time::civil::Date;
use serde::{Deserialize, Serialize};

use crate::bible;

const CATALOG_JSON: &str = include_str!("../database/data/bsb.json");

pub const THEMES: [&str; 5] = ["all", "stillness", "rest", "peace", "waiting"];

#[derive(Debug, Clone, Deserialize)]
pub struct Catalog {
    pub translation: String,
    pub passages: Vec<CatalogPassage>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CatalogPassage {
    pub slug: String,
    pub reference: String,
    pub book: String,
    pub chapter: i64,
    pub verse_start: i64,
    pub verse_end: i64,
    #[serde(default)]
    pub themes: Vec<String>,
    pub verses: Vec<Verse>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Verse {
    pub number: i64,
    pub text: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct ContextVerse {
    pub number: i64,
    pub text: String,
    pub featured: bool,
}

#[derive(Debug, Clone, Serialize)]
pub struct ContemplationPassage {
    pub slug: String,
    pub reference: String,
    pub translation: String,
    pub book_slug: String,
    pub chapter: i64,
    pub verse: Verse,
    pub verses: Vec<Verse>,
    pub context: Vec<ContextVerse>,
}

pub fn catalog() -> laravel::Result<Catalog> {
    serde_json::from_str(CATALOG_JSON).map_err(|error| laravel::Error::msg(error.to_string()))
}

pub fn featured_verse(passage: &CatalogPassage) -> Option<Verse> {
    passage
        .verses
        .iter()
        .find(|verse| verse.number == passage.verse_start)
        .cloned()
        .or_else(|| passage.verses.first().cloned())
}

pub fn normalize_theme(theme: Option<&str>) -> &'static str {
    THEMES
        .iter()
        .copied()
        .find(|known| Some(*known) == theme)
        .unwrap_or("all")
}

pub fn verse_of_the_day(theme: &str) -> laravel::Result<Option<ContemplationPassage>> {
    verse_for_day(laravel::time::today(), theme)
}

pub fn verse_for_day(day: Date, theme: &str) -> laravel::Result<Option<ContemplationPassage>> {
    let catalog = catalog()?;
    let theme = normalize_theme(Some(theme));
    let passages: Vec<&CatalogPassage> = catalog
        .passages
        .iter()
        .filter(|passage| theme == "all" || passage.themes.iter().any(|item| item == theme))
        .collect();

    if passages.is_empty() {
        return Ok(None);
    }

    let index = day_index(day) % passages.len();
    contemplation_passage(&catalog, passages[index])
}

fn contemplation_passage(catalog: &Catalog, passage: &CatalogPassage) -> laravel::Result<Option<ContemplationPassage>> {
    let Some(verse) = featured_verse(passage) else {
        return Ok(None);
    };

    let surrounding = bible::surrounding_verses(
        &passage.book,
        passage.chapter,
        passage.verse_start,
        passage.verse_end,
        3,
    )?;
    let context = if surrounding.is_empty() {
        passage
            .verses
            .iter()
            .map(|verse| ContextVerse {
                number: verse.number,
                text: verse.text.clone(),
                featured: true,
            })
            .collect()
    } else {
        surrounding
            .into_iter()
            .map(|verse| ContextVerse {
                featured: verse.number >= passage.verse_start && verse.number <= passage.verse_end,
                number: verse.number,
                text: verse.text,
            })
            .collect()
    };

    Ok(Some(ContemplationPassage {
        slug: passage.slug.clone(),
        reference: passage.reference.clone(),
        translation: catalog.translation.clone(),
        book_slug: bible::book_slug(&passage.book),
        chapter: passage.chapter,
        verse,
        verses: passage.verses.clone(),
        context,
    }))
}

fn day_index(day: Date) -> usize {
    let text = day.to_string();
    let year = text
        .get(0..4)
        .and_then(|value| value.parse::<usize>().ok())
        .unwrap_or(0);
    let month = text
        .get(5..7)
        .and_then(|value| value.parse::<usize>().ok())
        .unwrap_or(1);
    let date = text
        .get(8..10)
        .and_then(|value| value.parse::<usize>().ok())
        .unwrap_or(1);

    year * 372 + month * 31 + date
}
