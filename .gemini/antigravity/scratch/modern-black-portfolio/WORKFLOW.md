# AI Workflow Comparison

## Feature

Settings Form

## Round One

Prompt used:

"Build a React settings form with validation."

### Result

The generated code worked partially but lacked accessibility, had weak validation, and required significant manual review.

## Round Two

Prompt included:

- File references
- Constraints
- Validation rules
- Accessibility requirements
- Verification step

### Result

The generated implementation was more structured, included stronger validation, accessibility improvements, and required fewer manual fixes.

## Comparison

Round two initially took longer because I wrote a detailed specification. However, it reduced debugging time and review effort.

Specific improvements:

- Better error handling
- Stronger validation
- Cleaner code structure
- Added tests
- Accessibility support

## AI mistake I caught

The AI forgot to prevent mismatched passwords during validation in the first version. I fixed this during review.

## Conclusion

Writing a detailed specification produced higher-quality code and reduced overall development time despite taking longer at the start.
