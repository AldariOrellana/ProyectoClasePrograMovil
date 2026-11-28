
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';

// import Encabezado from './src/components/Encabezado';
// import CajaEstadistica from './src/components/CajaEstadistica';
// import TarjetaEjercicio from './src/components/TarjetaEjercicio';

// export default function App() {
//   return (
//     <View style={estilos.pantalla}>
//       <ScrollView
//         style={estilos.scroll}
//         contentContainerStyle={estilos.contenido}
//       >
//         <Encabezado
//           titulo="Mi rutina de hoy"
//           subtitulo="Lunes · Tren superior"
//         />

//         <View style={estilos.filaEstadisticas}>
//           <CajaEstadistica
//             valor="4"
//             etiqueta="Ejercicios"
//           />

//           <CajaEstadistica
//             valor="45"
//             etiqueta="Minutos"
//           />

//           <CajaEstadistica
//             valor="320"
//             etiqueta="Kcal"
//           />
//         </View>

//         <View style={estilos.seccion}>
//           <Text style={estilos.tituloSeccion}>
//             Ejercicios
//           </Text>

//           <Text style={estilos.descripcionSeccion}>
//             Completa los ejercicios de tu rutina.
//           </Text>
//         </View>

//         <TarjetaEjercicio
//           nombre="Press de banca"
//           series={4}
//           repeticiones={10}
//           grupoMuscular="pecho"
//         />

//         <TarjetaEjercicio
//           nombre="Remo con barra"
//           series={4}
//           repeticiones={12}
//           grupoMuscular="espalda"
//           destacado={true}
//         />

//         <TarjetaEjercicio
//           nombre="Press militar"
//           series={3}
//           repeticiones={12}
//           grupoMuscular="hombros"
//         />

//         <TarjetaEjercicio
//           nombre="Curl de bíceps"
//           series={3}
//           repeticiones={15}
//           grupoMuscular="biceps"
//         />
//       </ScrollView>
//     </View>
//   );
// }

// const estilos = StyleSheet.create({
//   pantalla: {
//     flex: 1,
//     backgroundColor: '#F5F7FB',
//     paddingTop: 64,
//   },
//   scroll: {
//     flex: 1,
//   },
//   contenido: {
//     paddingHorizontal: 20,
//     paddingBottom: 36,
//   },
//   filaEstadisticas: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'stretch',
//     gap: 10,
//     marginBottom: 32,
//   },
//   seccion: {
//     marginBottom: 18,
//   },
//   tituloSeccion: {
//     fontSize: 21,
//     fontWeight: '700',
//     color: '#17233B',
//     marginBottom: 6,
//   },
//   descripcionSeccion: {
//     fontSize: 13,
//     fontWeight: '400',
//     color: '#718096',
//   },
// });



import { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Switch,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import {
  Categoria,
  FiltroCategoria,
  Gasto,
  GastoEliminado,
} from './src/types/gasto';

import { gastosIniciales } from './src/data/gastosIniciales';

const categorias: Categoria[] = [
  'comida',
  'transporte',
  'ocio',
  'estudio',
];

const filtros: FiltroCategoria[] = ['todas', ...categorias];

const nombres: Record<FiltroCategoria, string> = {
  todas: 'Todas',
  comida: 'Comida',
  transporte: 'Transporte',
  ocio: 'Ocio',
  estudio: 'Estudio',
};

function moneda(monto: number): string {
  return `L ${monto.toFixed(2)}`;
}

function sumarGastos(gastos: Gasto[]): number {
  return gastos.reduce(
    (total, gasto) => total + Math.round(gasto.monto * 100),
    0
  ) / 100;
}

export default function App() {
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [presupuesto, setPresupuesto] = useState<number>(1500);
  const [filtro, setFiltro] = useState<FiltroCategoria>('todas');
  const [soloPendientes, setSoloPendientes] = useState<boolean>(false);
  const [cargando, setCargando] = useState<boolean>(true);

  const [gastoEliminado, setGastoEliminado] =
    useState<GastoEliminado | null>(null);

  const [descripcion, setDescripcion] = useState<string>('');
  const [monto, setMonto] = useState<string>('');
  const [categoria, setCategoria] = useState<Categoria>('comida');
  const [siguienteId, setSiguienteId] = useState<number>(9);

  const [mostrarCategorias, setMostrarCategorias] =
    useState<boolean>(false);

  const [mostrarFiltros, setMostrarFiltros] =
    useState<boolean>(false);

  const [descripcionEditada, setDescripcionEditada] =
    useState<boolean>(false);

  const [montoEditado, setMontoEditado] =
    useState<boolean>(false);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setGastos(gastosIniciales);
      setCargando(false);
    }, 1500);

    return () => clearTimeout(temporizador);
  }, []);

  useEffect(() => {
    if (gastoEliminado === null) {
      return;
    }

    const temporizador = setTimeout(() => {
      setGastoEliminado(actual =>
        actual === gastoEliminado ? null : actual
      );
    }, 5000);

    return () => clearTimeout(temporizador);
  }, [gastoEliminado]);

  const gastosVisibles = useMemo(() => {
    return gastos.filter(gasto => {
      const coincideCategoria =
        filtro === 'todas' || gasto.categoria === filtro;

      const coincideEstado =
        !soloPendientes || !gasto.pagado;

      return coincideCategoria && coincideEstado;
    });
  }, [gastos, filtro, soloPendientes]);

  const totalGastado = useMemo(() => {
    return sumarGastos(gastos);
  }, [gastos]);

  const totalPendiente = useMemo(() => {
    return sumarGastos(
      gastos.filter(gasto => !gasto.pagado)
    );
  }, [gastos]);

  const totalVisible = useMemo(() => {
    return sumarGastos(gastosVisibles);
  }, [gastosVisibles]);

  const porcentaje = useMemo(() => {
    return (totalGastado / presupuesto) * 100;
  }, [totalGastado, presupuesto]);

  const excedente = useMemo(() => {
    return Math.max(0, totalGastado - presupuesto);
  }, [totalGastado, presupuesto]);

  const anchoBarra = useMemo<`${number}%`>(() => {
    return `${Math.min(porcentaje, 100)}%`;
  }, [porcentaje]);

  const colorBarra = useMemo(() => {
    if (porcentaje < 70) {
      return '#329932';
    }

    if (porcentaje <= 100) {
      return '#E5B800';
    }

    return '#CC3333';
  }, [porcentaje]);

  const estiloProgreso = useMemo(() => {
    return StyleSheet.create({
      barra: {
        width: anchoBarra,
        backgroundColor: colorBarra,
      },
    });
  }, [anchoBarra, colorBarra]);

  const mayorGasto = useMemo(() => {
    if (gastos.length === 0) {
      return null;
    }

    const totales = categorias.map(opcion => ({
      categoria: opcion,
      monto: sumarGastos(
        gastos.filter(gasto => gasto.categoria === opcion)
      ),
    }));

    return totales.reduce((mayor, actual) => {
      return actual.monto > mayor.monto ? actual : mayor;
    });
  }, [gastos]);

  const mensajeVacio = useMemo(() => {
    const textoCategoria =
      filtro === 'todas' ? '' : ` de ${filtro}`;

    const textoEstado =
      soloPendientes ? ' pendientes' : '';

    return `No hay gastos${textoCategoria}${textoEstado}`;
  }, [filtro, soloPendientes]);

  const descripcionLimpia = descripcion.trim();
  const montoLimpio = monto.trim().replace(',', '.');
  const montoNumerico = Number(montoLimpio);

  const gastoDuplicado = gastos.some(
    gasto =>
      gasto.descripcion.trim().toLowerCase() ===
        descripcionLimpia.toLowerCase() &&
      gasto.categoria === categoria
  );

  const errorDescripcion =
    descripcionLimpia.length < 3
      ? 'La descripción debe tener al menos 3 caracteres.'
      : gastoDuplicado
        ? 'Ya existe un gasto con esta descripción y categoría.'
        : '';

  const errorMonto =
    montoLimpio === '' || !Number.isFinite(montoNumerico)
      ? 'Ingrese un monto válido.'
      : montoNumerico <= 0
        ? 'El monto debe ser mayor que cero.'
        : !/^\d+(\.\d{1,2})?$/.test(montoLimpio)
          ? 'El monto debe tener un máximo de dos decimales.'
          : '';

  const formularioValido =
    errorDescripcion === '' && errorMonto === '';

  function disminuirPresupuesto() {
    setPresupuesto(anterior =>
      Math.max(500, anterior - 100)
    );
  }

  function aumentarPresupuesto() {
    setPresupuesto(anterior =>
      Math.min(5000, anterior + 100)
    );
  }

  function cambiarEstado(id: number) {
    setGastos(anteriores =>
      anteriores.map(gasto =>
        gasto.id === id
          ? { ...gasto, pagado: !gasto.pagado }
          : gasto
      )
    );
  }

  function eliminarGasto(id: number) {
    const posicion = gastos.findIndex(
      gasto => gasto.id === id
    );

    if (posicion === -1) {
      return;
    }

    setGastoEliminado({
      gasto: gastos[posicion],
      posicion,
    });

    setGastos(anteriores =>
      anteriores.filter(gasto => gasto.id !== id)
    );
  }

  function deshacerEliminacion() {
    if (gastoEliminado === null) {
      return;
    }

    const { gasto, posicion } = gastoEliminado;

    setGastos(anteriores => [
      ...anteriores.slice(0, posicion),
      gasto,
      ...anteriores.slice(posicion),
    ]);

    setGastoEliminado(null);
  }

  function agregarGasto() {
    if (!formularioValido) {
      return;
    }

    const nuevoGasto: Gasto = {
      id: siguienteId,
      descripcion: descripcionLimpia,
      monto: montoNumerico,
      categoria,
      pagado: false,
    };

    setGastos(anteriores => [
      nuevoGasto,
      ...anteriores,
    ]);

    setSiguienteId(anterior => anterior + 1);

    setGastoEliminado(anterior =>
      anterior === null
        ? null
        : {
            ...anterior,
            posicion: anterior.posicion + 1,
          }
    );

    if (filtro !== 'todas' && filtro !== categoria) {
      setFiltro('todas');
    }

    setDescripcion('');
    setMonto('');
    setCategoria('comida');
    setMostrarCategorias(false);
    setMostrarFiltros(false);
    setDescripcionEditada(false);
    setMontoEditado(false);
  }

  if (cargando) {
    return (
      <View style={styles.carga}>
        <ActivityIndicator size="large" color="#2457A7" />

        <Text style={styles.textoCarga}>
          Cargando gastos…
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.pantalla}
      contentContainerStyle={styles.contenido}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>
        Mis gastos de la semana
      </Text>

      <View style={styles.resumen}>
        <Text style={styles.subtitulo}>
          Resumen semanal
        </Text>

        <Text>Total gastado: {moneda(totalGastado)}</Text>

        <Text>
          Pendiente de pago: {moneda(totalPendiente)}
        </Text>

        <Text>Total visible: {moneda(totalVisible)}</Text>

        <Text>Presupuesto: {moneda(presupuesto)}</Text>

        <Text style={styles.porcentaje}>
          Presupuesto utilizado: {porcentaje.toFixed(1)}%
        </Text>

        <View style={styles.barra}>
          <View
            style={[styles.progreso, estiloProgreso.barra]}
          />
        </View>

        {excedente > 0 && (
          <Text style={styles.error}>
            Excedió el presupuesto por {moneda(excedente)}
          </Text>
        )}

        <Text style={styles.mayorGasto}>
          Categoría con mayor gasto:{' '}
          {mayorGasto
            ? `${nombres[mayorGasto.categoria]} - ${moneda(mayorGasto.monto)}`
            : 'Sin gastos'}
        </Text>
      </View>

      <View style={styles.fila}>
        <Pressable
          disabled={presupuesto <= 500}
          onPress={disminuirPresupuesto}
          style={[
            styles.botonPresupuesto,
            presupuesto <= 500 && styles.deshabilitado,
          ]}
        >
          <Text>-100</Text>
        </Pressable>

        <Pressable
          disabled={presupuesto >= 5000}
          onPress={aumentarPresupuesto}
          style={[
            styles.botonPresupuesto,
            presupuesto >= 5000 && styles.deshabilitado,
          ]}
        >
          <Text>+100</Text>
        </Pressable>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
          Agregar gasto
        </Text>

        <Text style={styles.etiqueta}>Descripción</Text>

        <TextInput
          style={styles.entrada}
          placeholder="Descripción del gasto"
          placeholderTextColor="#888888"
          value={descripcion}
          onChangeText={texto => {
            setDescripcion(texto);
            setDescripcionEditada(true);
          }}
        />

        {descripcionEditada && errorDescripcion !== '' && (
          <Text style={styles.error}>
            {errorDescripcion}
          </Text>
        )}

        <Text style={styles.etiqueta}>Monto</Text>

        <TextInput
          style={styles.entrada}
          placeholder="0.00"
          placeholderTextColor="#888888"
          keyboardType="decimal-pad"
          value={monto}
          onChangeText={texto => {
            setMonto(texto);
            setMontoEditado(true);
          }}
        />

        {montoEditado && errorMonto !== '' && (
          <Text style={styles.error}>
            {errorMonto}
          </Text>
        )}

        <Text style={styles.etiqueta}>Categoría</Text>

        <Pressable
          style={styles.selector}
          onPress={() => {
            setMostrarCategorias(anterior => !anterior);
            setMostrarFiltros(false);
          }}
        >
          <Text>{nombres[categoria]}</Text>

          <Text>
            {mostrarCategorias ? '▲' : '▼'}
          </Text>
        </Pressable>

        {mostrarCategorias && (
          <View style={styles.listaOpciones}>
            {categorias.map(opcion => (
              <Pressable
                key={opcion}
                style={[
                  styles.opcion,
                  categoria === opcion &&
                    styles.opcionSeleccionada,
                ]}
                onPress={() => {
                  setCategoria(opcion);
                  setMostrarCategorias(false);
                }}
              >
                <Text>{nombres[opcion]}</Text>
              </Pressable>
            ))}
          </View>
        )}

        <Pressable
          disabled={!formularioValido}
          onPress={agregarGasto}
          style={[
            styles.botonAgregar,
            !formularioValido && styles.deshabilitado,
          ]}
        >
          <Text style={styles.textoBotonAgregar}>
            Agregar gasto
          </Text>
        </Pressable>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>
          Gastos registrados
        </Text>

        <Text style={styles.etiqueta}>
          Filtrar por categoría
        </Text>

        <Pressable
          style={styles.selector}
          onPress={() => {
            setMostrarFiltros(anterior => !anterior);
            setMostrarCategorias(false);
          }}
        >
          <Text>{nombres[filtro]}</Text>

          <Text>
            {mostrarFiltros ? '▲' : '▼'}
          </Text>
        </Pressable>

        {mostrarFiltros && (
          <View style={styles.listaOpciones}>
            {filtros.map(opcion => (
              <Pressable
                key={opcion}
                style={[
                  styles.opcion,
                  filtro === opcion &&
                    styles.opcionSeleccionada,
                ]}
                onPress={() => {
                  setFiltro(opcion);
                  setMostrarFiltros(false);
                }}
              >
                <Text>{nombres[opcion]}</Text>
              </Pressable>
            ))}
          </View>
        )}

        <View style={styles.filaSwitch}>
          <Text>Solo pendientes</Text>

          <Switch
            value={soloPendientes}
            onValueChange={setSoloPendientes}
          />
        </View>

        {gastoEliminado !== null && (
          <View style={styles.aviso}>
            <Text style={styles.textoAviso}>
              Se eliminó «{gastoEliminado.gasto.descripcion}».
            </Text>

            <Pressable onPress={deshacerEliminacion}>
              <Text style={styles.textoDeshacer}>
                Deshacer
              </Text>
            </Pressable>
          </View>
        )}

        {gastosVisibles.length === 0 && (
          <Text style={styles.mensajeVacio}>
            {mensajeVacio}
          </Text>
        )}

        {gastosVisibles.map((gasto, indice) => (
          <View key={gasto.id} style={styles.gasto}>
            <View style={styles.encabezadoGasto}>
              <Text style={styles.descripcionGasto}>
                {indice + 1}. {gasto.descripcion}
              </Text>

              <Text style={styles.montoGasto}>
                {moneda(gasto.monto)}
              </Text>
            </View>

            <Text style={estilosCategorias[gasto.categoria]}>
              {nombres[gasto.categoria]}
            </Text>

            <Text
              style={
                gasto.pagado
                  ? styles.pagado
                  : styles.pendiente
              }
            >
              {gasto.pagado ? 'Pagado' : 'Pendiente'}
            </Text>

            <View style={styles.acciones}>
              <Pressable
                style={styles.botonEstado}
                onPress={() => cambiarEstado(gasto.id)}
              >
                <Text style={styles.textoBotonEstado}>
                  {gasto.pagado
                    ? 'Marcar como pendiente'
                    : 'Marcar como pagado'}
                </Text>
              </Pressable>

              <Pressable
                style={styles.botonEliminar}
                onPress={() => eliminarGasto(gasto.id)}
              >
                <Text style={styles.textoEliminar}>
                  Eliminar
                </Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const estilosCategorias = StyleSheet.create({
  comida: {
    color: '#287233',
  },
  transporte: {
    color: '#2457A7',
  },
  ocio: {
    color: '#B5651D',
  },
  estudio: {
    color: '#7045A0',
  },
});

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contenido: {
    padding: 16,
    paddingTop: 50,
    paddingBottom: 30,
  },
  carga: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  textoCarga: {
    marginTop: 10,
  },
  titulo: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  resumen: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    padding: 12,
    gap: 7,
  },
  porcentaje: {
    marginTop: 5,
  },
  barra: {
    height: 12,
    backgroundColor: '#DDDDDD',
    overflow: 'hidden',
  },
  progreso: {
    height: '100%',
  },
  mayorGasto: {
    marginTop: 6,
  },
  fila: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  botonPresupuesto: {
    flex: 1,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    padding: 10,
    borderRadius: 4,
  },
  deshabilitado: {
    opacity: 0.4,
  },
  seccion: {
    marginTop: 25,
  },
  etiqueta: {
    marginTop: 10,
    marginBottom: 5,
  },
  entrada: {
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 4,
    padding: 10,
    fontSize: 15,
    color: '#222222',
  },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 4,
    padding: 12,
  },
  listaOpciones: {
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 4,
    marginTop: 4,
  },
  opcion: {
    padding: 12,
  },
  opcionSeleccionada: {
    backgroundColor: '#DDDDDD',
  },
  botonAgregar: {
    backgroundColor: '#2457A7',
    padding: 12,
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 15,
  },
  textoBotonAgregar: {
    color: '#FFFFFF',
  },
  error: {
    color: '#CC2222',
    fontSize: 12,
    marginTop: 5,
  },
  filaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  aviso: {
    backgroundColor: '#EEEEEE',
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  textoAviso: {
    flex: 1,
    fontSize: 13,
  },
  textoDeshacer: {
    color: '#2457A7',
    fontWeight: 'bold',
  },
  mensajeVacio: {
    textAlign: 'center',
    color: '#666666',
    paddingVertical: 20,
  },
  gasto: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD',
    paddingVertical: 14,
    gap: 5,
  },
  encabezadoGasto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  descripcionGasto: {
    flex: 1,
    fontWeight: 'bold',
    fontSize: 15,
  },
  montoGasto: {
    fontWeight: 'bold',
  },
  pagado: {
    color: '#287233',
  },
  pendiente: {
    color: '#A56A00',
  },
  acciones: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 5,
  },
  botonEstado: {
    backgroundColor: '#EEEEEE',
    padding: 9,
    borderRadius: 4,
    flex: 1,
    alignItems: 'center',
  },
  textoBotonEstado: {
    fontSize: 13,
    color: '#333333',
  },
  botonEliminar: {
    padding: 9,
  },
  textoEliminar: {
    color: '#CC2222',
    fontSize: 13,
  },
});
