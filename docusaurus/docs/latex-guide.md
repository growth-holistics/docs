---
title: LaTeX Math Formula Guide
description: How to use LaTeX math formulas in Docusaurus 3.x
---

# LaTeX Math Formula Guide for Docusaurus 3.x

This guide explains how to use LaTeX math formulas in your MDX documentation with Docusaurus 3.x.

## Setup Complete ✅

Your Docusaurus project is now configured to render LaTeX math formulas using KaTeX. The following have been set up:

1. **Installed packages**: `remark-math@6.0.0` and `rehype-katex@7.0.0`
2. **Configured plugins** in `docusaurus.config.js`
3. **Added KaTeX CSS** stylesheet

## How to Use Math Formulas

### Inline Math

Use single dollar signs `$...$` for inline math:

**Example:**
```markdown
The formula $E = mc^2$ is Einstein's famous equation.
```

**Renders as:** The formula $E = mc^2$ is Einstein's famous equation.

### Display Math (Block)

Use double dollar signs `$$...$$` for display math (centered on its own line):

**Example:**
```markdown
$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$
```

**Renders as:**
$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

## Common LaTeX Commands

### Greek Letters
- `\alpha` → $\alpha$
- `\beta` → $\beta$
- `\gamma` → $\gamma$
- `\pi` → $\pi$
- `\sigma` → $\sigma$
- `\Delta` → $\Delta$

### Operators
- `\sum` → $\sum$
- `\int` → $\int$
- `\prod` → $\prod$
- `\lim` → $\lim$

### Relations
- `\leq` → $\leq$
- `\geq` → $\geq$
- `\neq` → $\neq$
- `\approx` → $\approx$

### Special Characters
- `\infty` → $\infty$
- `\partial` → $\partial$
- `\nabla` → $\nabla$
- `\pm` → $\pm$

## Practical Examples for Your Documentation

### Percentage Calculations

```markdown
$$
\text{Percentage} = \frac{\text{Partial Amount}}{\text{Total Amount}} \times 100\%
$$
```

### Time Period Formulas

```markdown
$$
\text{Current Period} - \text{N Period} < \text{Date} \leq \text{Current Period}
$$
```

### Statistical Formulas

```markdown
$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$
```

## Tips and Best Practices

1. **Escaping in MDX**: If you have issues with curly braces `{}` in your LaTeX, you might need to escape them or wrap the formula in backticks.

2. **Complex Formulas**: For complex formulas, always use display math (double dollar signs) for better readability.

3. **Text in Formulas**: Use `\text{...}` to include regular text within formulas:
   ```markdown
   $$\text{Total Sales} = \sum_{i=1}^{n} \text{Price}_i \times \text{Quantity}_i$$
   ```

4. **Fractions**: Use `\frac{numerator}{denominator}` for fractions:
   ```markdown
   $$\frac{a+b}{c+d}$$
   ```

5. **Matrices**: Use matrix environments:
   ```markdown
   $$
   \begin{pmatrix}
   a & b \\
   c & d
   \end{pmatrix}
   $$
   ```

## Troubleshooting

If math formulas are not rendering:

1. **Check syntax**: Ensure you're using proper LaTeX syntax
2. **Clear cache**: Run `yarn clear` and rebuild
3. **Check console**: Look for any JavaScript errors
4. **MDX conflicts**: Some characters like `<` and `>` might need to be escaped as `\lt` and `\gt`

## Converting Your Existing Content

To convert your existing documentation to use LaTeX:

1. Replace code blocks containing formulas with proper LaTeX syntax
2. Use `$...$` for inline math
3. Use `$$...$$` for display math
4. Test the rendering in development mode

Example conversion:
```markdown
<!-- Before -->
```
percentage = Partial Amount / Total Amount
```

<!-- After -->
$$
\text{percentage} = \frac{\text{Partial Amount}}{\text{Total Amount}}
$$
```