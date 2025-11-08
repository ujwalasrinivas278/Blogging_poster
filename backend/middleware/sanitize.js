const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');
const Filter = require('bad-words');
const filter = new Filter();

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

const sanitizeInput = (req, res, next) => {
  if (req.body.content) {
    req.body.content = DOMPurify.sanitize(req.body.content, {
      ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'blockquote', 'code', 'pre', 'img'],
      ALLOWED_ATTR: ['href', 'src', 'alt', 'title']
    });
  }
  
  if (req.body.title) {
    req.body.title = DOMPurify.sanitize(req.body.title);
  }
  
  if (req.body.excerpt) {
    req.body.excerpt = DOMPurify.sanitize(req.body.excerpt);
  }
  
  next();
};

const filterProfanity = (req, res, next) => {
  if (req.body.content) {
    req.body.content = filter.clean(req.body.content);
  }
  
  if (req.body.title) {
    req.body.title = filter.clean(req.body.title);
  }
  
  if (req.body.comment) {
    req.body.comment = filter.clean(req.body.comment);
  }
  
  next();
};

module.exports = { sanitizeInput, filterProfanity };

