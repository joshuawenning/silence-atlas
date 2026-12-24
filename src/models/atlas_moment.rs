use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::{Passage, User};

#[model]
pub struct AtlasMoment {
    pub id: u64,
    pub visitor_key: String,
    pub user_id: Option<u64>,
    pub passage_id: u64,
    pub verse_number: Option<i64>,
    pub highlight: Option<String>,
    pub note: Option<String>,
    pub constellation_x: Option<f64>,
    pub constellation_y: Option<f64>,
    pub saved_at: Timestamp,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub passage: BelongsTo<Passage>,
    #[belongs_to]
    pub user: BelongsTo<Option<User>>,
}
