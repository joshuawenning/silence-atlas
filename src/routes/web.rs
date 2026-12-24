use laravel::prelude::*;

use crate::http::handlers::{atlas, bible, contemplation, settings};

pub fn routes(route: &mut Router) {
    route.get("/", contemplation::show);
    route.get("/atlas", atlas::show);
    route.post("/atlas", atlas::store);
    route.delete("/atlas", atlas::destroy);
    route.get("/settings", settings::show);
    route.post("/settings", settings::update);
    route.get("/bible", bible::index);
    route.get("/bible/{book}", bible::show_book);
    route.get("/bible/{book}/{chapter}", bible::show_chapter);

    route.fallback(async || laravel::abort(404));
}
