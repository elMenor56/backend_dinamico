function exito(res, data = null, mensaje = "Operación exitosa", status = 200) {
    return res.status(status).json({
        ok: true,
        mensaje,
        data
    });
}

function fallo(res, mensaje = "Error interno en el servidor", status = 500) {
    return res.status(status).json({
        ok: false,
        mensaje
    });
}

module.exports = { exito, fallo };