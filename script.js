:root {
    --bg-color: #0f172a;
    --card-bg: rgba(30, 41, 59, 0.7);
    --primary-color: #38bdf8;
    --secondary-color: #a855f7;
    --text-color: #ffffff;
    --text-muted: #94a3b8;
    /* Neon Colors */
    --neon-blue: #00d2ff;
    --neon-purple: #9d50bb;
    --neon-green: #39ff14;
    --neon-red: #ff3131;
    --neon-orange: #ff9100;
    --neon-yellow: #fff01f;
}

* {
    margin: 0; padding: 0; box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    scroll-behavior: smooth;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    line-height: 1.6;
    overflow-x: hidden;
}

/* Gradient Text Helper */
.gradient-text {
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: bold;
}

nav {
    display: flex; justify-content: space-between; align-items: center;
    padding: 20px 50px; position: fixed; width: 100%; top: 0;
    background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(10px);
    z-index: 1000; border-bottom: 1px solid rgba(56, 189, 248, 0.3);
}

.logo { font-size: 1.2rem; font-weight: bold; color: var(--primary-color); text-shadow: 0 0 10px var(--primary-color); }

/* Home Section */
.home-content h1 {
    font-size: 4rem;
    margin: 10px 0;
    background: linear-gradient(to right, #00d2ff, #9d50bb, #ff3131);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.3));
}

/* Section Titles with Neon Glow */
.section-title { 
    text-align: center; font-size: 2.5rem; margin-bottom: 50px; 
    color: var(--text-color);
    text-shadow: 0 0 15px var(--primary-color);
}

/* Profile Card Neon */
.profile-card { 
    background: var(--card-bg); padding: 20px; border-radius: 20px; 
    border: 2px solid var(--primary-color);
    box-shadow: 0 0 15px var(--primary-color), inset 0 0 5px var(--primary-color);
    text-align: center; width: 300px; 
}

/* Hobby & Skill Neon Pills */
.skill-pill, .hobby-card { 
    padding: 12px 25px; border-radius: 15px; background: var(--card-bg); 
    border: 2px solid transparent; transition: 0.3s; cursor: pointer;
    font-weight: 600;
}

.h-1, .s-1 { border-color: var(--neon-red); box-shadow: 0 0 10px var(--neon-red); color: #ff9999; }
.h-2, .s-2 { border-color: var(--neon-green); box-shadow: 0 0 10px var(--neon-green); color: #b2ffb2; }
.h-3, .s-3 { border-color: var(--neon-blue); box-shadow: 0 0 10px var(--neon-blue); color: #b2ebff; }
.h-4, .s-4 { border-color: var(--neon-orange); box-shadow: 0 0 10px var(--neon-orange); color: #ffcc99; }
.h-5, .s-5 { border-color: var(--neon-purple); box-shadow: 0 0 10px var(--neon-purple); color: #e0b2ff; }

.skill-pill:hover, .hobby-card:hover { transform: scale(1.1); box-shadow: 0 0 20px currentColor; }

/* Growth Cards Neon Borders */
.growth-card { 
    background: var(--card-bg); padding: 30px; border-radius: 20px; 
    border: 1px solid rgba(255,255,255,0.1);
}
.card-strengths { border: 2px solid var(--neon-green); box-shadow: 0 0 15px var(--neon-green); }
.card-achievements { border: 2px solid var(--neon-yellow); box-shadow: 0 0 15px var(--neon-yellow); }
.card-weaknesses { border: 2px solid var(--neon-red); box-shadow: 0 0 15px var(--neon-red); }
.card-struggles { border: 2px solid var(--neon-orange); box-shadow: 0 0 15px var(--neon-orange); }

/* Project Cards Neon */
.project-card { 
    background: var(--card-bg); padding: 30px; border-radius: 20px; 
    border: 2px solid; text-align: center; transition: 0.3s;
}
.p-1 { border-color: var(--neon-blue); box-shadow: 0 0 10px var(--neon-blue); }
.p-2 { border-color: var(--secondary-color); box-shadow: 0 0 10px var(--secondary-color); }
.p-3 { border-color: var(--neon-yellow); box-shadow: 0 0 10px var(--neon-yellow); }
.p-4 { border-color: var(--neon-green); box-shadow: 0 0 10px var(--neon-green); }

/* Certificate Neon Styling */
.cert-card {
    display: flex; align-items: center; gap: 40px; background: var(--card-bg);
    padding: 30px; border-radius: 25px; border: 2px solid var(--primary-color);
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.3); transition: 0.3s ease;
}
.cert-card:hover { transform: translateY(-10px); box-shadow: 0 0 30px var(--primary-color); }

.cert-img-box img {
    width: 100%; border-radius: 15px;
    border: 2px solid var(--secondary-color);
    box-shadow: 0 0 15px var(--secondary-color);
}

/* Contact Button Neon */
.contact-form button {
    padding: 15px; border-radius: 10px; border: none; font-weight: bold;
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    color: white; cursor: pointer; transition: 0.3s;
    box-shadow: 0 0 15px var(--secondary-color);
}
.contact-form button:hover { box-shadow: 0 0 25px var(--primary-color); transform: scale(1.02); }

/* Input Focus Neon */
.contact-form input:focus, .contact-form textarea:focus {
    outline: none; border-color: var(--primary-color);
    box-shadow: 0 0 10px var(--primary-color);
}