// Programa per a la micro:bit de la micro:bitada 2027
// Enganxa'l a la vista JavaScript de makecode.microbit.org i descarrega'l a la micro:bit.
// - Botó A: comença / fa girar els escuts
// - Sacsejar: atura els escuts (hall)
// - Inclinació esquerra/dreta: guia l'escombra (repte I)
basic.showIcon(IconNames.Diamond)
input.onButtonPressed(Button.A, function () {
    serial.writeLine("A")
})
input.onGesture(Gesture.Shake, function () {
    serial.writeLine("SHAKE")
})
basic.forever(function () {
    serial.writeLine("X:" + input.acceleration(Dimension.X))
    basic.pause(50)
})
