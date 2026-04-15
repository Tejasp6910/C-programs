import React from "react";

function App() {

const programs = [

{
name:"1A - Multiply Two Numbers",
code:`#include <stdio.h>

int main() {
    int num1, num2, result;

    printf("Enter first number: ");
    scanf("%d", &num1);

    printf("Enter second number: ");
    scanf("%d", &num2);

    result = num1 * num2;

    printf("Multiplication = %d\\n", result);

    return 0;
}`
},

{
name:"1B - Positive or Negative",
code:`#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    (num >= 0) ? printf("Number is Positive\\n")
               : printf("Number is Negative\\n");

    return 0;
}`
},

{
name:"1A - Sum of 1 to N",
code:`#include <stdio.h>

int main() {
    int n, sum;

    printf("Enter a number: ");
    scanf("%d", &n);

    sum = n * (n + 1) / 2;

    printf("Sum of first %d numbers = %d\\n", n, sum);

    return 0;
}`
},

{
name:"1B - Odd or Even",
code:`#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    (num % 2 == 0) ? printf("Number is Even\\n")
                   : printf("Number is Odd\\n");

    return 0;
}`
},

{
name:"2A - Area of Circle",
code:`#include <stdio.h>

int main() {
    float radius, area;
    const float PI = 3.14;

    printf("Enter radius: ");
    scanf("%f", &radius);

    area = PI * radius * radius;

    printf("Area of Circle = %.2f\\n", area);

    return 0;
}`
},

{
name:"2B - Area of Triangle",
code:`#include <stdio.h>
#define HALF 0.5

int main() {
    float base, height, area;

    printf("Enter base and height: ");
    scanf("%f %f", &base, &height);

    area = HALF * base * height;

    printf("Area of Triangle = %.2f\\n", area);

    return 0;
}`
},

{
name:"3A - Gravitational Force",
code:`#include <stdio.h>

int main() {
    double m1, m2, d, force;
    const double G = 6.67e-11;

    printf("Enter mass m1: ");
    scanf("%lf", &m1);

    printf("Enter mass m2: ");
    scanf("%lf", &m2);

    printf("Enter distance between centers: ");
    scanf("%lf", &d);

    force = G * m1 * m2 / (d * d);

    printf("Gravitational Force = %e Newton\\n", force);

    return 0;
}`
},

{
name:"3B - Addition",
code:`#include <stdio.h>

int main() {
    int num1, num2, sum;

    printf("Enter first number: ");
    scanf("%d", &num1);

    printf("Enter second number: ");
    scanf("%d", &num2);

    sum = num1 + num2;

    printf("Sum = %d\\n", sum);

    return 0;
}`
},

{
name:"4A - Celsius to Fahrenheit",
code:`#include <stdio.h>

int main() {
    float celsius, fahrenheit;

    printf("Enter temperature in Celsius: ");
    scanf("%f", &celsius);

    fahrenheit = (celsius * 9/5) + 32;

    printf("Temperature in Fahrenheit = %.2f\\n", fahrenheit);

    return 0;
}`
},

{
name:"4B - Increment and Decrement",
code:`#include <stdio.h>

int main() {
    int a = 10;

    printf("Initial value: %d\\n", a);

    printf("Pre-increment (++a): %d\\n", ++a);
    printf("Post-increment (a++): %d\\n", a++);

    printf("Value after post-increment: %d\\n", a);

    printf("Pre-decrement (--a): %d\\n", --a);
    printf("Post-decrement (a--): %d\\n", a--);

    printf("Value after post-decrement: %d\\n", a);

    return 0;
}`
},

{
name:"4A - Fahrenheit to Celsius",
code:`#include <stdio.h>

int main() {
    float fahrenheit, celsius;

    printf("Enter temperature in Fahrenheit: ");
    scanf("%f", &fahrenheit);

    celsius = (fahrenheit - 32) * 5/9;

    printf("Temperature in Celsius = %.2f\\n", celsius);

    return 0;
}`
},

{
name:"4B - Average of Five Numbers",
code:`#include <stdio.h>

int main() {
    float n1, n2, n3, n4, n5, sum, avg;

    printf("Enter five numbers: ");
    scanf("%f %f %f %f %f", &n1, &n2, &n3, &n4, &n5);

    sum = n1 + n2 + n3 + n4 + n5;

    avg = sum / 5;

    printf("Average = %.2f\\n", avg);

    return 0;
}`
},

{
name:"4A - Distance Conversion",
code:`#include <stdio.h>

int main() {
    int feet, inches, total_inches;
    float centimeters, meters;

    printf("Enter distance (feet and inches): ");
    scanf("%d %d", &feet, &inches);

    total_inches = (feet * 12) + inches;

    centimeters = total_inches * 2.54;

    meters = centimeters / 100;

    printf("Distance in centimeters = %.2f cm\\n", centimeters);
    printf("Distance in meters = %.2f m\\n", meters);

    return 0;
}`
},

{
name:"4B - Swap Two Numbers",
code:`#include <stdio.h>

int main() {
    int a, b, temp;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    temp = a;
    a = b;
    b = temp;

    printf("After swapping: a = %d, b = %d\\n", a, b);

    return 0;
}`
},

{
name:"5A - Implicit Conversion",
code:`#include <stdio.h>

int main() {
    int a = 10;
    float b = 5.5;
    float result;

    result = a + b;

    printf("Result = %.2f\\n", result);

    return 0;
}`
},

{
name:"5B - Explicit Conversion",
code:`#include <stdio.h>

int main() {
    int a = 10, b = 3;
    float result;

    result = (float)a / b;

    printf("Result = %.2f\\n", result);

    return 0;
}`
},

{
name:"5A - Student Information",
code:`#include <stdio.h>

int main() {
    char name[50], branch[50], college[50], dob[20];
    int roll_no;
    float percentage;

    printf("Enter Name: ");
    scanf(" %[^\n]", name);

    printf("Enter Roll Number: ");
    scanf("%d", &roll_no);

    printf("Enter Percentage: ");
    scanf("%f", &percentage);

    printf("Enter Date of Birth: ");
    scanf(" %[^\n]", dob);

    printf("Enter Branch: ");
    scanf(" %[^\n]", branch);

    printf("Enter College: ");
    scanf(" %[^\n]", college);

    printf("\\n----- Student Information -----\\n");
    printf("Name : %s\\n", name);
    printf("Roll No : %d\\n", roll_no);
    printf("Percentage : %.2f\\n", percentage);
    printf("DOB : %s\\n", dob);
    printf("Branch : %s\\n", branch);
    printf("College : %s\\n", college);

    return 0;
}`
},

{
name:"5B - Employee Information",
code:`#include <stdio.h>

int main() {
    char name[50], department[50], doj[20];
    float salary;

    printf("Enter Employee Name: ");
    scanf(" %[^\n]", name);

    printf("Enter Department: ");
    scanf(" %[^\n]", department);

    printf("Enter Date of Joining: ");
    scanf(" %[^\n]", doj);

    printf("Enter Salary: ");
    scanf("%f", &salary);

    printf("\\n----- Employee Information -----\\n");
    printf("Name : %s\\n", name);
    printf("Department : %s\\n", department);
    printf("DOJ : %s\\n", doj);
    printf("Salary : %.2f\\n", salary);

    return 0;
}`
},

{
name:"6A - Zero Positive Negative",
code:`#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    if (num == 0)
        printf("Number is Zero\\n");
    else if (num > 0)
        printf("Number is Positive\\n");
    else
        printf("Number is Negative\\n");

    return 0;
}`
},

{
name:"6A - Maximum of Three Numbers",
code:`#include <stdio.h>

int main() {
    int a, b, c, max;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a > b && a > c)
        max = a;
    else if (b > c)
        max = b;
    else
        max = c;

    printf("Maximum number is: %d\\n", max);

    return 0;
}`
},

{
name:"6B - Leap Year",
code:`#include <stdio.h>

int main() {
    int year;

    printf("Enter a year: ");
    scanf("%d", &year);

    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
        printf("Leap Year\\n");
    else
        printf("Not a Leap Year\\n");

    return 0;
}`
},

{
name:"7A - Minimum of Three Numbers",
code:`#include <stdio.h>

int main() {
    int a, b, c, min;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a < b && a < c)
        min = a;
    else if (b < c)
        min = b;
    else
        min = c;

    printf("Minimum number is: %d\\n", min);

    return 0;
}`
},

{
name:"7B - Eligible for Exam Form",
code:`#include <stdio.h>

int main() {
    int age;

    printf("Enter age: ");
    scanf("%d", &age);

    if (age >= 21 && age <= 35)
        printf("Candidate is eligible for exam form\\n");
    else
        printf("Candidate is not eligible\\n");

    return 0;
}`
},

{
name:"7A - Vowel Check",
code:`#include <stdio.h>

int main() {
    char ch;

    printf("Enter a character: ");
    scanf(" %c", &ch);

    if (ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'||
        ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U')
        printf("It is a vowel\\n");
    else
        printf("It is not a vowel\\n");

    return 0;
}`
},

{
name:"8A - Left Shift",
code:`#include <stdio.h>

int main() {
    int num, result;

    printf("Enter a number: ");
    scanf("%d", &num);

    result = num << 4;

    printf("Result after left shift by 4: %d\\n", result);

    return 0;
}`
},

{
name:"8B - Bitwise AND",
code:`#include <stdio.h>

int main() {
    int a, b, result;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    result = a & b;

    printf("Bitwise AND result: %d\\n", result);

    return 0;
}`
},

{
name:"9A - Even Odd (if-else)",
code:`#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    if (num % 2 == 0)
        printf("Number is Even\\n");
    else
        printf("Number is Odd\\n");

    return 0;
}`
},

{
name:"9B - Divisible by 3 and 5",
code:`#include <stdio.h>

int main() {
    int num;

    printf("Enter a number: ");
    scanf("%d", &num);

    if (num % 3 == 0 && num % 5 == 0)
        printf("Number is divisible by 3 and 5\\n");
    else
        printf("Number is not divisible by 3 and 5\\n");

    return 0;
}`}
];

const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    alert("Copied!");
};

return (
<div style={{padding:"40px",textAlign:"center",background:"#0f172a",minHeight:"100vh",color:"white"}}>
    <h2>C Practical Programs</h2>

    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"15px"}}>
        {programs.map((p,i)=>(
            <button key={i}
                onClick={()=>copyCode(p.code)}
                style={{
                    padding:"15px",
                    borderRadius:"10px",
                    border:"none",
                    cursor:"pointer",
                    fontWeight:"bold"
                }}>
                {p.name}
            </button>
        ))}
    </div>
</div>
);
}

export default App;