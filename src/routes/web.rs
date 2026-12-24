use laravel::prelude::*;

use crate::http::handlers::{atlas, contemplation};

pub fn routes(route: &mut Router) {
    route.get("/", contemplation::show);
    route.get("/atlas", atlas::show);

    route.fallback(async || laravel::abort(404));
}
