from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/procesar', methods=['POST'])
def procesar():
    nombre = request.form['nombre']
    email = request.form['email']
    return f"<h1>Gracias, {nombre}. Hemos recibido tu correo: {email}</h1>"

if __name__ == '__main__':
    app.run(debug=True)
