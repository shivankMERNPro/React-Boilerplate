import DOMPurify from "dompurify";

/**
 * XSS Protection Utility
 * -----------------------------------------
 * Safely stringify or read rich text content by removing
 * malicious scripts to prevent XSS attacks.
 */

export const sanitizeHtml = (htmlString) => {
  if (!htmlString || typeof htmlString !== "string") return htmlString;
  
  return DOMPurify.sanitize(htmlString, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "a", "p", "br", "ul", "ol", "li"],
    ALLOWED_ATTR: ["href", "target", "rel"],
  });
};

/**
 * Basic Object Sanitizer
 * Strips basic dangerous patterns from object values (for data injection protection)
 */
export const sanitizeData = (data) => {
  if (typeof data === "string") {
    // Basic JS script stripping
    return data.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
  }
  
  if (Array.isArray(data)) {
    return data.map(item => sanitizeData(item));
  }
  
  if (data !== null && typeof data === "object") {
    const sanitizedObj = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        sanitizedObj[key] = sanitizeData(data[key]);
      }
    }
    return sanitizedObj;
  }
  
  return data;
};
