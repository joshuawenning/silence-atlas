use laravel::db::seeder;
use laravel::model::{create, update};

use crate::models::Passage;
use crate::passages as passage_catalog;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    passages().await?;

    Ok(())
}

#[seeder(without_events)]
pub async fn passages() -> laravel::Result<()> {
    let catalog = passage_catalog::catalog()?;

    for (index, entry) in catalog.passages.iter().enumerate() {
        let verse_text = passage_catalog::featured_verse(entry)
            .map(|verse| verse.text)
            .unwrap_or_default();
        let passage_text = entry
            .verses
            .iter()
            .map(|verse| verse.text.as_str())
            .collect::<Vec<_>>()
            .join(" ");

        if let Some(mut passage) = Passage::query().filter(Passage::slug.eq(&entry.slug)).first().await? {
            update!(passage {
                reference: entry.reference.clone(),
                book: entry.book.clone(),
                chapter: entry.chapter,
                verse_start: entry.verse_start,
                verse_end: entry.verse_end,
                translation: catalog.translation.clone(),
                verse_text,
                passage_text,
                sort_order: index as i64,
            })
            .await?;
            continue;
        }

        create!(Passage {
            slug: entry.slug.clone(),
            reference: entry.reference.clone(),
            book: entry.book.clone(),
            chapter: entry.chapter,
            verse_start: entry.verse_start,
            verse_end: entry.verse_end,
            translation: catalog.translation.clone(),
            verse_text,
            passage_text,
            sort_order: index as i64,
        })
        .await?;
    }

    Ok(())
}
