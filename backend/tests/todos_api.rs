use axum::{
    body::{Body, to_bytes},
    http::{Method, Request, StatusCode, header},
};
use serde_json::{Value, json};
use todo_api::app;
use tower::ServiceExt;

#[tokio::test]
async fn user_can_add_a_work_todo_with_a_deadline_and_see_it_in_the_work_list() {
    let app = app();

    let create_response = app
        .clone()
        .oneshot(
            Request::builder()
                .method(Method::POST)
                .uri("/todos")
                .header(header::CONTENT_TYPE, "application/json")
                .body(Body::from(
                    json!({
                        "title": "Prepare sprint planning",
                        "category": "work",
                        "deadline": "2026-05-01"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();

    assert_eq!(create_response.status(), StatusCode::CREATED);

    let list_response = app
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/todos?category=work")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();

    assert_eq!(list_response.status(), StatusCode::OK);

    let body = to_bytes(list_response.into_body(), usize::MAX)
        .await
        .unwrap();
    let todos: Value = serde_json::from_slice(&body).unwrap();

    assert_eq!(todos[0]["title"], "Prepare sprint planning");
    assert_eq!(todos[0]["category"], "work");
    assert_eq!(todos[0]["deadline"], "2026-05-01");
}

#[tokio::test]
async fn user_can_remove_a_todo_so_it_no_longer_appears_in_the_list() {
    let app = app();

    let create_response = app
        .clone()
        .oneshot(
            Request::builder()
                .method(Method::POST)
                .uri("/todos")
                .header(header::CONTENT_TYPE, "application/json")
                .body(Body::from(
                    json!({
                        "title": "Archive notes",
                        "category": "work",
                        "deadline": "2026-05-02"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let body = to_bytes(create_response.into_body(), usize::MAX)
        .await
        .unwrap();
    let created_todo: Value = serde_json::from_slice(&body).unwrap();
    let todo_id = created_todo["id"].as_str().unwrap();

    let delete_response = app
        .clone()
        .oneshot(
            Request::builder()
                .method(Method::DELETE)
                .uri(format!("/todos/{todo_id}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();

    assert_eq!(delete_response.status(), StatusCode::NO_CONTENT);

    let list_response = app
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/todos?category=work")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let body = to_bytes(list_response.into_body(), usize::MAX)
        .await
        .unwrap();
    let todos: Value = serde_json::from_slice(&body).unwrap();

    assert_eq!(todos.as_array().unwrap().len(), 0);
}

#[tokio::test]
async fn user_can_list_all_todos_without_filtering_by_category() {
    let app = app();

    for todo in [
        json!({
            "title": "Prepare sprint planning",
            "category": "work",
            "deadline": "2026-05-01"
        }),
        json!({
            "title": "Buy groceries",
            "category": "private",
            "deadline": "2026-05-03"
        }),
    ] {
        let create_response = app
            .clone()
            .oneshot(
                Request::builder()
                    .method(Method::POST)
                    .uri("/todos")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(todo.to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(create_response.status(), StatusCode::CREATED);
    }

    let list_response = app
        .oneshot(
            Request::builder()
                .method(Method::GET)
                .uri("/todos")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();

    assert_eq!(list_response.status(), StatusCode::OK);

    let body = to_bytes(list_response.into_body(), usize::MAX)
        .await
        .unwrap();
    let todos: Value = serde_json::from_slice(&body).unwrap();

    assert_eq!(todos.as_array().unwrap().len(), 2);
    assert_eq!(todos[0]["title"], "Prepare sprint planning");
    assert_eq!(todos[1]["title"], "Buy groceries");
}
