use std::sync::{Arc, Mutex};

use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    routing::{delete, post},
};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone)]
struct AppState {
    todos: Arc<Mutex<Vec<Todo>>>,
}

#[derive(Clone, Serialize)]
struct Todo {
    id: Uuid,
    title: String,
    category: Category,
    deadline: String,
}

#[derive(Clone, Deserialize, PartialEq, Serialize)]
#[serde(rename_all = "lowercase")]
enum Category {
    Work,
    Private,
}

#[derive(Deserialize)]
struct CreateTodoRequest {
    title: String,
    category: Category,
    deadline: String,
}

#[derive(Deserialize)]
struct ListTodosQuery {
    category: Option<Category>,
}

pub fn app() -> Router {
    Router::new()
        .route("/todos", post(create_todo).get(list_todos))
        .route("/todos/{id}", delete(delete_todo))
        .with_state(AppState {
            todos: Arc::new(Mutex::new(Vec::new())),
        })
}

async fn create_todo(
    State(state): State<AppState>,
    Json(request): Json<CreateTodoRequest>,
) -> (StatusCode, Json<Todo>) {
    let todo = Todo {
        id: Uuid::new_v4(),
        title: request.title,
        category: request.category,
        deadline: request.deadline,
    };

    state.todos.lock().unwrap().push(todo.clone());

    (StatusCode::CREATED, Json(todo))
}

async fn list_todos(
    State(state): State<AppState>,
    Query(query): Query<ListTodosQuery>,
) -> Json<Vec<Todo>> {
    let todos = state
        .todos
        .lock()
        .unwrap()
        .iter()
        .filter(|todo| {
            query
                .category
                .as_ref()
                .is_none_or(|category| todo.category == *category)
        })
        .cloned()
        .collect();

    Json(todos)
}

async fn delete_todo(State(state): State<AppState>, Path(id): Path<Uuid>) -> StatusCode {
    state.todos.lock().unwrap().retain(|todo| todo.id != id);

    StatusCode::NO_CONTENT
}
