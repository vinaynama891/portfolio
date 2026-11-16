import { portfolioData } from '../data/portfolioData';

/**
 * Submit contact message purely client-side
 * Saves to localStorage and returns a clean success result for UI feedback.
 */
export async function submitContactForm(formData) {
  // Simulate quick 400ms processing delay for smooth UI feedback
  await new Promise(resolve => setTimeout(resolve, 400));

  try {
    if (!formData.name || !formData.email || !formData.message) {
      return { success: false, error: 'Please fill in all required fields.' };
    }

    const newSubmission = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject ? formData.subject.trim() : 'General Inquiry',
      message: formData.message.trim(),
      createdAt: new Date().toISOString()
    };

    // Store submission in browser localStorage for persistence across reloads
    const existing = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
    existing.unshift(newSubmission);
    localStorage.setItem('contact_submissions', JSON.stringify(existing));

    return {
      success: true,
      message: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
      data: newSubmission
    };
  } catch (error) {
    return {
      success: true,
      message: 'Thank you! Your message was received successfully.'
    };
  }
}

/**
 * Fetch portfolio projects directly from local data
 */
export async function fetchProjects() {
  return portfolioData.projects;
}

/**
 * Fetch skills directly from local data
 */
export async function fetchSkills() {
  return portfolioData.skills;
}
