from flask import Flask, render_template

app = Flask(__name__)

@app.get('/')
def home():
    return render_template('home.html', message='Flask template rendering is working.')

if __name__ == '__main__':
    app.run(debug=True)
