import { portfolioData } from '../data/portfolioData';

const CONTACT_EMAIL = 'vinaynama20@gmail.com';

/**
 * Submit contact message via FormSubmit so it arrives directly in email.
 * Also saves a local backup in localStorage.
 */
export async function submitContactForm(formData) {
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

    const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: newSubmission.name,
        email: newSubmission.email,
        _subject: newSubmission.subject || `New Portfolio Message from ${newSubmission.name}`,
        message: newSubmission.message,
        _captcha: 'false'
      })
    });

    const result = await response.json();

    if (!response.ok || result.success === 'false') {
      return {
        success: false,
        error: result.message || 'Could not send message. Please try again.'
      };
    }

    // Store submission in browser localStorage as backup
    try {
      const existing = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      existing.unshift(newSubmission);
      localStorage.setItem('contact_submissions', JSON.stringify(existing));
    } catch (_) {
      // Ignore localStorage errors
    }

    return {
      success: true,
      message: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
      data: newSubmission
    };
  } catch (error) {
    return {
      success: false,
      error: 'Network error while sending message. Please try again or email directly.'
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
