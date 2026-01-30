Feature: Login y carrito de compras

  Scenario: Login exitoso y agregar producto al carrito
    Given el usuario accede a la aplicación
    When inicia sesión con credenciales válidas
    And agrega un producto al carrito
    Then el carrito muestra 1 item
    And cierra sesión
