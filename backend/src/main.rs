#[tokio::main]
async fn main() {
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000")
        .await
        .expect("bind todo API listener");

    axum::serve(listener, todo_api::app())
        .await
        .expect("serve todo API");
}
