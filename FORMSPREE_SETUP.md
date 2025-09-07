# Formspree Setup Guide (Recommended)

## Why Formspree?
- ✅ No complex OAuth setup required
- ✅ Works immediately after setup
- ✅ 1000 submissions/month on free plan
- ✅ Built-in spam protection
- ✅ Much more reliable than EmailJS

## Quick Setup (5 minutes):

### Step 1: Create Formspree Account
1. Go to [formspree.io](https://formspree.io)
2. Click "Get Started" (it's free!)
3. Sign up with your email

### Step 2: Create New Form
1. After logging in, click "+ New Form"
2. Enter form name: "Portfolio Contact Form"
3. Enter your email: `chanderveersinghchauhan08@gmail.com`
4. Click "Create Form"

### Step 3: Get Your Form ID
1. You'll see your form endpoint like: `https://formspree.io/f/xabc1234`
2. Copy just the ID part: `xabc1234` (the part after `/f/`)

### Step 4: Update Contact.js
1. Open `/src/components/Contact.js`
2. Find this line:
   ```javascript
   const [state, handleSubmit] = useForm("REPLACE_WITH_YOUR_FORMSPREE_ID");
   ```
3. Replace `REPLACE_WITH_YOUR_FORMSPREE_ID` with your actual form ID:
   ```javascript
   const [state, handleSubmit] = useForm("xabc1234");
   ```

### Step 5: Test Your Form
1. Save the file and restart your dev server if needed
2. Go to your contact form
3. Fill it out and submit
4. Check your email inbox!
5. Check Formspree dashboard to see the submission

## That's it! 🎉

Your contact form will now:
- ✅ Send emails to your Gmail
- ✅ Show loading states
- ✅ Display success/error messages
- ✅ Reset form after successful submission
- ✅ Handle spam protection automatically

## Free Plan Includes:
- 1000 submissions per month
- Spam filtering
- Email notifications
- Dashboard to view submissions
- Integrations with 25+ services

Much simpler than EmailJS and way more reliable! 