import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle } from "lucide-react";

export default function Contador() {
  const [count, setCount] = useState(0);
  const [alerta, setAlerta] = useState({ tipo: "", mensaje: "" });

  const mostrarAlerta = (tipo, mensaje) => {
    setAlerta({ tipo, mensaje });
    setTimeout(() => setAlerta({ tipo: "", mensaje: "" }), 2000);
  };

  const incrementar = () => {
    setCount(count + 1);
    mostrarAlerta("success", "Contador incrementado 👍");
  };

  const decrementar = () => {
    if (count === 0) {
      mostrarAlerta("error", "No puede disminuir más, el valor ya es 0 ⚠️");
    } else {
      setCount(count - 1);
      mostrarAlerta("success", "Contador disminuido 👎");
    }
  };

  const reiniciar = () => {
    setCount(0);
    mostrarAlerta("success", "Contador reiniciado 🔁");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 p-4">
      <motion.div
        className="bg-white shadow-xl rounded-2xl p-8 text-center w-full max-w-sm"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h1 className="text-2xl font-bold mb-6 text-blue-600">Contador de Daniel</h1>

        {/* Número del contador */}
        <motion.div
          className="text-6xl font-extrabold mb-8 text-gray-700"
          key={count}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          {count}
        </motion.div>

        {/* Botones */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={decrementar}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
          >
            - Disminuir
          </button>
          <button
            onClick={reiniciar}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold"
          >
            Reiniciar
          </button>
          <button
            onClick={incrementar}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold"
          >
            + Aumentar
          </button>
        </div>

        {/* Alerta personalizada */}
        {alerta.mensaje && (
          <motion.div
            className={`flex items-center justify-center gap-2 p-3 rounded-lg text-white ${
              alerta.tipo === "error" ? "bg-red-500" : "bg-green-500"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {alerta.tipo === "error" ? (
              <AlertCircle size={20} />
            ) : (
              <CheckCircle size={20} />
            )}
            <span>{alerta.mensaje}</span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}