# Email Editor Backend Simulator

This directory shows how a backend API *would* integrate with the Email Editor.

## Files Simulated

For a production Email Editor, you would typically have:

```
backend/
├── app/Models/EmailTemplate.php      # Template data model
├── app/Http/Controllers/
│   └── EmailTemplateController.php   # API endpoints
├── database/migrations/
│   └── create_email_templates_table.php
├── routes/
│   └── api.php                       # API routes
└── tests/
    └── EmailTemplateControllerTest.php
```

## Example API Endpoints

```
POST   /api/templates              - Save template
GET    /api/templates/:id          - Load template
PATCH  /api/templates/:id          - Update template
DELETE /api/templates/:id          - Delete template
GET    /api/templates              - List templates
```

## Integration with Frontend

The frontend would use these endpoints:

```javascript
// Save email template
await api.post('/api/templates', {
  name: 'Weekly Newsletter',
  content: {
    blocks: [...],
    settings: {...}
  }
})

// Load template
const template = await api.get('/api/templates/123')

// Export as HTML
const htmlContent = emailService.generateHTML(template.content)
```

## Future Enhancements

- Email preview in different clients
- Template library
- Drag and drop to email service integration
- A/B testing
- Recipient targeting
- Scheduled sending

---

Note: The Email Editor focuses on frontend skills for MailerLite.
See Campaign Dashboard for a complete backend implementation.
