use laravel::prelude::*;
use laravel::str;

pub fn id(session: &Session) -> String {
    if let Some(id) = session.get::<String>("visitor_id") {
        return id;
    }

    let id = str::uuid().to_string();
    session.put("visitor_id", &id);
    id
}
