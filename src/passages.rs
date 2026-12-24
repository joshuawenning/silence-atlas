use serde::{Deserialize, Serialize};

const CATALOG_JSON: &str = include_str!("../database/data/kjv.json");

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
    pub verses: Vec<Verse>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Verse {
    pub number: i64,
    pub text: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct ContemplationPassage {
    pub slug: String,
    pub reference: String,
    pub translation: String,
    pub verse: Verse,
    pub verses: Vec<Verse>,
    pub previous_slug: Option<String>,
    pub next_slug: Option<String>,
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

pub fn contemplation(slug: Option<&str>) -> laravel::Result<Option<ContemplationPassage>> {
    let catalog = catalog()?;
    if catalog.passages.is_empty() {
        return Ok(None);
    }

    let index = slug
        .and_then(|slug| catalog.passages.iter().position(|passage| passage.slug == slug))
        .unwrap_or(0);
    let passage = &catalog.passages[index];
    let Some(verse) = featured_verse(passage) else {
        return Ok(None);
    };

    let previous_slug = index
        .checked_sub(1)
        .map(|previous| catalog.passages[previous].slug.clone());
    let next_slug = catalog.passages.get(index + 1).map(|next| next.slug.clone());

    Ok(Some(ContemplationPassage {
        slug: passage.slug.clone(),
        reference: passage.reference.clone(),
        translation: catalog.translation.clone(),
        verse,
        verses: passage.verses.clone(),
        previous_slug,
        next_slug,
    }))
}
