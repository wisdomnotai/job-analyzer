from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

JOB_ROLES = [
    {
        "role": "Data Analyst",
        "skills": ["SQL", "Excel", "Python", "Data Visualization"],
        "level": "Entry",
        "description": "Analyze data to help companies make better decisions."
    },
    {
        "role": "Business Intelligence Analyst",
        "skills": ["Power BI", "SQL", "Data Modeling", "DAX"],
        "level": "Mid",
        "description": "Transform data into actionable insights using BI tools."
    },
    {
        "role": "Data Scientist",
        "skills": ["Python", "Machine Learning", "Pandas", "Statistics"],
        "level": "Senior",
        "description": "Build predictive models and extract value from complex data."
    },
    {
        "role": "Data Engineer",
        "skills": ["Python", "ETL", "Airflow", "SQL", "Data Warehousing"],
        "level": "Mid",
        "description": "Design and build systems for collecting and storing data."
    },
    {
        "role": "Machine Learning Engineer",
        "skills": ["Python", "TensorFlow", "Scikit-Learn", "MLOps"],
        "level": "Senior",
        "description": "Deploy machine learning models into production environments."
    },
    {
        "role": "Marketing Data Analyst",
        "skills": ["Google Analytics", "SQL", "A/B Testing", "Excel"],
        "level": "Entry",
        "description": "Analyze marketing campaigns to optimize performance."
    },
    {
        "role": "Financial Data Analyst",
        "skills": ["Excel", "Financial Modeling", "SQL", "Power BI"],
        "level": "Mid",
        "description": "Analyze financial data to forecast future trends."
    },
    {
        "role": "Product Analyst",
        "skills": ["A/B Testing", "Mixpanel", "SQL", "Python"],
        "level": "Mid",
        "description": "Analyze product usage data to improve user experience."
    },
    {
        "role": "Risk Analyst",
        "skills": ["Statistics", "R", "Python", "Risk Modeling"],
        "level": "Senior",
        "description": "Identify and analyze potential risks to the business."
    },
    {
        "role": "Data Visualization Specialist",
        "skills": ["Tableau", "Power BI", "SQL", "Design Thinking"],
        "level": "Entry",
        "description": "Create visual representations of data to communicate insights."
    }
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/analyze', methods=['POST'])
def analyze():
    data = request.json
    user_skills = [s.strip().lower() for s in data.get('skills', [])]
    
    matches = []
    
    for job in JOB_ROLES:
        job_skills = [s.lower() for s in job['skills']]
        matched_skills = [s for s in job_skills if s in user_skills]
        match_percentage = int((len(matched_skills) / len(job_skills)) * 100) if job_skills else 0
        
        if match_percentage > 0:
            matches.append({
                "role": job['role'],
                "level": job['level'],
                "match_percentage": match_percentage,
                "matched_skills": matched_skills,
                "missing_skills": [s for s in job['skills'] if s.lower() not in user_skills],
                "description": job.get("description", "")
            })
    
    # Sort by match percentage descending
    matches.sort(key=lambda x: x['match_percentage'], reverse=True)
    
    return jsonify(matches)

if __name__ == '__main__':
    app.run(debug=True)
