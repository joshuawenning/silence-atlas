use laravel::model::{HasMany, model};
use laravel::time::Timestamp;

use crate::models::AtlasMoment;

#[model]
pub struct Passage {
    pub id: u64,
    pub slug: String,
    pub reference: String,
    pub book: String,
    pub chapter: i64,
    pub verse_start: i64,
    pub verse_end: i64,
    pub translation: String,
    pub verse_text: String,
    pub passage_text: String,
    #[default]
    pub sort_order: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub moments: HasMany<AtlasMoment>,
}
