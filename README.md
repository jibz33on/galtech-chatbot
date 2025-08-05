# GalTech AI Chatbot

An AI-powered chatbot built with **Django**, **TensorFlow**, and **NLTK**. It classifies user messages into predefined intents and returns appropriate responses through a web interface.

This project combines machine learning and web development to deliver a full-stack intelligent assistant — and demonstrates practical integration of NLP, REST APIs, and frontend interaction.

---


## Why I Built This

This was one of my favorite AI projects because it blends multiple skills:
- Training an intent classification model with NLP
- Building REST APIs using Django
- Creating a usable and interactive frontend
- Delivering a working chatbot from scratch

It also laid the foundation for more advanced AI agent workflows — like voice bots or automated research assistants.

---

##  Tech Stack

- **Python**  
- **TensorFlow** – for model training and inference  
- **NLTK** – tokenization, stemming, and intent processing  
- **Django** – backend and REST API  
- **Django REST Framework** – API layer  
- **HTML/CSS/JS** – frontend chatbot UI  

---

## 📁 Project Structure

### 📁 Project Structure

```plaintext
GalTechChatBotProject/
├── chatbot/
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── chatbot_api_logic.py
│   ├── models.py
│   ├── tests.py
│   ├── urls.py
│   ├── views.py
│   ├── templates/
│   │   └── chatbot/
│   │       └── index.html
│   └── static/
│       └── chatbot/
│           ├── style.css
│           └── script.js
├── galtechbot/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── intents.json
├── chatbot_model.h5
├── classes.pkl
├── words.pkl
├── db.sqlite3
├── manage.py
├── requirements.txt
└── README.md



---

## ⚙ How to Run Locally

### 1. Clone the repo

```bash
git clone https://github.com/jibz33on/galtech-chatbot.git
cd galtech-chatbot
2. Install dependencies
bash
Copy
Edit
pip install -r requirements.txt
3. Run migrations
bash
Copy
Edit
python manage.py migrate
4. Start the development server
bash
Copy
Edit
python manage.py runserver
