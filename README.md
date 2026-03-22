# Engineering Tools Dashboard

A comprehensive web-based dashboard featuring essential engineering calculation tools for computer engineering students and professionals.

## Features

### 🔢 Binary Converter
- Convert between binary, decimal, and hexadecimal number systems
- Real-time conversion with input validation
- Visual bit breakdown showing place values for binary numbers

### ⚡ Ohm's Law Calculator
- Calculate voltage, current, resistance, and power
- Interactive circuit diagram visualization
- Automatic calculation of missing values

### 📏 Unit Converter
- Convert between units in multiple categories:
  - Length (meters, feet, inches, etc.)
  - Weight (kilograms, pounds, ounces)
  - Temperature (Celsius, Fahrenheit, Kelvin)
  - Frequency (Hz, kHz, MHz, GHz)
  - Data (bytes, KB, MB, GB)
- Bidirectional conversion
- Easy unit swapping

### 🔌 Logic Gate Simulator
- Interactive simulation of 7 logic gates:
  - AND, OR, NOT, NAND, NOR, XOR, XNOR
- Click-to-toggle inputs with visual feedback
- Truth tables with current state highlighting
- Boolean expressions display

### 🎨 Resistor Color Code Calculator
- Visual resistor with selectable color bands
- Real-time resistance calculation
- Support for 4-band resistors (2 digits + multiplier + tolerance)

## Design & UI

- **Dark Theme**: Modern dark slate theme with emerald green accents
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Grid Background**: Subtle animated grid pattern overlay
- **Glass Morphism**: Backdrop blur effects and translucent elements
- **Typography**: JetBrains Mono font for technical content
- **Interactive Elements**: Smooth transitions and hover effects

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No frameworks, pure JavaScript functionality
- **Responsive Design**: Mobile-first approach with media queries

## File Structure

```
EngineeringToolsDashboard_HTML/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js          # JavaScript functionality
└── README.md          # This file
```

## How to Use

1. **Clone or download** the project files
2. **Open `index.html`** in any modern web browser
3. **Navigate between tools** using the tab buttons at the top
4. **Use each tool** according to its specific interface

### Tool Navigation
- Click on any tab (Binary Converter, Ohm's Law, Unit Converter, Logic Gates, Resistor Colors)
- Each tool has its own dedicated interface and functionality

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Features in Detail

### Binary Converter
- Input validation ensures only valid characters
- Cross-system conversion (binary ↔ decimal ↔ hex)
- Bit breakdown shows contribution of each bit to the total value

### Ohm's Law Calculator
- Enter any two values to calculate the remaining two
- Visual circuit representation updates in real-time
- Power calculation included

### Unit Converter
- Category-based organization
- Precise conversions with 6 decimal places
- Swap functionality for easy reverse conversions

### Logic Gate Simulator
- Visual input toggles (0/1 states)
- Complete truth tables for each gate
- Expression evaluation with current inputs

### Resistor Color Code
- Color picker interface for each band
- Visual resistor updates with selections
- Accurate resistance calculations with proper units

## Contributing

This is a static HTML/CSS/JS implementation. To contribute:

1. Fork the repository
2. Make your changes
3. Test in multiple browsers
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Credits

Built for computer engineering education and practical use. Inspired by common engineering calculation needs and modern web design principles.