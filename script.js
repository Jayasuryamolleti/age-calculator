document.getElementById('calculate-btn').addEventListener('click', function() {
    const dob = new Date(document.getElementById('dob').value);
    const today = new Date();
    
    if (!dob.getTime()) {
        alert('Please select a valid date');
        return;
    }
    
    if (dob > today) {
        alert('Date cannot be in the future');
        return;
    }
    
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    
    document.getElementById('age').textContent = age;
});

// Set max date to today
document.getElementById('dob').max = new Date().toISOString().split('T')[0];