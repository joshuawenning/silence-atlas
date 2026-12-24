use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("atlas_moments", |table| {
            table.text("highlight").nullable();
        })
        .await
}
