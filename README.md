# Ideal Gas Law Simulation

This interactive simulation models the Ideal Gas Law, exploring how pressure (P), volume (V), temperature (T), and the number of moles (n) relate to each other according to the Ideal Gas Law equation,

$$
PV = nRT
$$

where $R$ is the universal gas constant.

Users can experiment with the relationships between these variables and observe how changing one affects the others in real time.

This simulation can be found on p5.js [here](https://editor.p5js.org/saphiooo/sketches/tx5AMGRkv).

## How to Use

1. Open the simulation using the link above.
2. Identify variable roles:
   In the code editor on the left, assign each of the four variables P, V, n, and T as Independent (I), Dependent (D), or Controlled (C).
   There can be only one independent variable and dependent variable at a time. For instance,
   ```js
    let volumetype = I;
    let molstype = D;
    let temperaturetype = C;
    let pressuretype = C;
   ```
   sets Volume as the independent variable, the number of moles as the dependent variable, and pressure and temperature as constants.
3. Set variable values:
   Enter starting and ending values for each variable.
   - Controlled variables will be set to their starting values the entirety of the simulation.
   - Dependent variables will be calculated dynamically based on the Ideal Gas Law.
    ```js
   // Volume (Size of Container)
    let startvolume = 100; 
    let finalvolume = 400;
    // Mols (Number of Moles)
    let startmols = 20; 
    let finalmols = 200; 
    // Temperature (Speed of Particles)
    let starttemperature = 40;
    let finaltemperature = 200; 
    // Pressure
    let startpressure = 100; 
    let finalpressure = 600;
    ```
    For instance, the code snippet above with volume as the independent variable will increase volume from 100 to 400 L through the simulation's duration. Temperature will be set to 40K, and pressure will be set to 100 Pa. The number of moles will be recalculated for every increase in volume, and graphed appropriately. 
4. Click the Run button on the right to run the simulation with the set constants and variables.

## Credits
This project was originally written for Processing by Zachary Horine and [Jason Galbraith](https://github.com/jasongalbraith). 

It was adapted for p5.js by [Sophia Wang](https://github.com/saphiooo), with improved refactoring and added features of dynamic scaling on displayed graphs.
