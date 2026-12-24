use laravel::broadcast::{Channels, Member};
use laravel::prelude::*;
use serde_json::json;

use crate::visitor;

pub fn routes(channel: &mut Channels) {
    channel.presence("contemplation", contemplation);
}

async fn contemplation(session: Session) -> laravel::Result<Option<Member>> {
    let id = visitor::id(&session);

    Ok(Some(Member::new(id.clone(), json!({ "id": id }))?))
}
