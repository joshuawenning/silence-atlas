use laravel::prelude::*;

use crate::http::handlers::{atlas, contemplation, settings};

pub fn routes(route: &mut Router) {
    route.get("/", contemplation::show);
    route.get("/atlas", atlas::show);
    route.post("/atlas", atlas::store);
    route.get("/settings", settings::show);
    route.post("/settings", settings::update);

    route.fallback(async || laravel::abort(404));
}
