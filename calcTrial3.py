import sys

num1 = float(input("Enter First Number: "))

operatorInput = input("Enter an operator: ")

if operatorInput == "+" or operatorInput == "-" or operatorInput == "*" or operatorInput == "/" or operatorInput == "%" :
    num2 = float(input("Enter Second Number: "))

match operatorInput:
    case '+':
        result = num1 + num2
    case '-':
        result = num1 - num2

    case '*':
        result = num1 * num2

    case '/':
        if num2 == 0:
            print("Error: Can't divide by zero.")
            sys.exit()
        else:
            result = num1 / num2

    case '%':
        result = num1 % num2
    case _:
        print("Error! Invalid operator: " + operatorInput)
        sys.exit()

print("Total Result: ", result)
