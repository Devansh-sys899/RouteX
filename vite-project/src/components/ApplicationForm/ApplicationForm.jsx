import React, { useState } from 'react';
import './ApplicationForm.css'
import axios from 'axios';

const ApplicationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        passportNumber: '',
        visaType: '',
        document: null
    });

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function handleFileChange(e) {
        setFormData({ ...formData, document: e.target.files[0] });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        
        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            data.append(key, formData[key]);
        });

        try {
            const res = await axios.post('http://localhost:8000/api/applications', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert(res.data.message);
        } catch (error) {
            alert('Error submitting the details');
        }
    }

    return (
        <div className='application-form-container'>
            <form onSubmit={handleSubmit}>
                <h2>Visa Application</h2>
                <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="text" name="passportNumber" placeholder="Passport Number" onChange={handleChange} required />
                <select name="visaType" onChange={handleChange} required>
                    <option value="">Select Visa</option>
                    <option value="Tourist">Tourist</option>
                    <option value="Work">Work</option>
                    <option value="Student">Student</option>
                </select>
                <input type="file" name="document" onChange={handleFileChange} />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default ApplicationForm;
