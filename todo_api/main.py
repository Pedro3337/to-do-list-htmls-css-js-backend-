from flask import Flask, request, jsonify
import sqlite3
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # libera CORS para o frontend

DB_NAME = "database.db"

# ------------------------
# CONEXÃO COM O BANCO
# ------------------------
def get_db():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

# ------------------------
# CRIAR TABELAS
# ------------------------
def create_tables():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
    """)

    conn.commit()
    conn.close()

create_tables()

# ------------------------
# CADASTRO
# ------------------------
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"error": "Dados inválidos"}), 400

    conn = get_db()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            (username, password)
        )
        conn.commit()
        return jsonify({"message": "Usuário cadastrado com sucesso"})
    except sqlite3.IntegrityError:
        return jsonify({"error": "Usuário já existe"}), 400
    finally:
        conn.close()

# ------------------------
# LOGIN
# ------------------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM users WHERE username=? AND password=?",
        (username, password)
    )
    user = cursor.fetchone()
    conn.close()

    if user:
        return jsonify({
            "message": "Login OK",
            "user_id": user["id"],
            "username": user["username"]
        })
    else:
        return jsonify({"error": "Login inválido"}), 401

# ------------------------
# CRIAR TAREFA
# ------------------------
@app.route("/tasks", methods=["POST"])
def create_task():
    data = request.json

    user_id = data.get("user_id")
    title = data.get("title")
    description = data.get("description")

    if not user_id or not title or not description:
        return jsonify({"error": "Dados inválidos"}), 400

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)",
        (int(user_id), title, description)
    )

    conn.commit()
    task_id = cursor.lastrowid
    conn.close()

    return jsonify({
        "id": task_id,
        "title": title,
        "description": description
    })

# ------------------------
# LISTAR TAREFAS DO USUÁRIO
# ------------------------
@app.route("/tasks/<int:user_id>", methods=["GET"])
def get_tasks(user_id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM tasks WHERE user_id=?",
        (user_id,)
    )
    tasks = cursor.fetchall()
    conn.close()

    return jsonify([dict(task) for task in tasks])

# ------------------------
# DELETAR TAREFA
# ------------------------
@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    conn.commit()

    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Tarefa não encontrada"}), 404

    conn.close()
    return jsonify({"message": "Tarefa deletada com sucesso"})

@app.route("/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    data = request.json
    title = data.get("title")
    description = data.get("description")

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE tasks
        SET title = ?, description = ?
        WHERE id = ?
    """, (title, description, task_id))

    conn.commit()

    cursor.execute("SELECT * FROM tasks WHERE id = ?", (task_id,))
    task = cursor.fetchone()

    conn.close()

    return jsonify(dict(task)), 200


# ------------------------
# INICIAR SERVIDOR
# ------------------------
if __name__ == "__main__":
    app.run(debug=True)
