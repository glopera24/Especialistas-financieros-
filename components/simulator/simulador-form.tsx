"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { MessageCircle, Info } from "lucide-react";
import { simular, formatCOP } from "@/lib/finance";
import { siteConfig } from "@/lib/site-config";

type FormValues = {
  tipo: "hipotecario" | "leasing" | "vehicular";
  tipoIngreso: "empleado" | "independiente";
  valorTotal: number;
  cuotaInicialPct: number;
  tasaEA: number;
  plazoMeses: number;
};

export function SimuladorForm() {
  const [resultado, setResultado] = useState<ReturnType<typeof simular> | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { tipo: "hipotecario", tipoIngreso: "empleado", cuotaInicialPct: 30, plazoMeses: 240 },
  });

  const tipo = watch("tipo");
  const tipoIngreso = watch("tipoIngreso");
  const valorTotal = Number(watch("valorTotal") || 0);
  const esVivienda = tipo === "hipotecario" || tipo === "leasing";
  const esVis = tipo === "hipotecario" && valorTotal > 0 && valorTotal < 265000000;
  const porcentajeSugerido = tipo === "leasing" ? 20 : tipo === "hipotecario" ? (esVis ? 20 : 30) : 30;
  const plazoMaximo = tipo === "vehicular" ? 72 : tipoIngreso === "independiente" ? 240 : 360;

  useEffect(() => {
    const actual = Number(watch("plazoMeses") || 1);
    if (actual > plazoMaximo) setValue("plazoMeses", plazoMaximo, { shouldValidate: true });
  }, [plazoMaximo, setValue, watch]);

  const onSubmit = (values: FormValues) => {
    setResultado(
      simular({
        valorTotal: Number(values.valorTotal),
        cuotaInicialPct: Number(values.cuotaInicialPct),
        tasaEA: Number(values.tasaEA),
        plazoMeses: Number(values.plazoMeses),
      })
    );
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
        noValidate
      >
        <div>
          <Label htmlFor="tipo">Tipo de crédito</Label>
          <Select id="tipo" {...register("tipo")}>
            <option value="hipotecario">Hipotecario</option>
            <option value="leasing">Leasing habitacional</option>
            <option value="vehicular">Vehicular</option>
          </Select>
        </div>

        {esVivienda && (
          <div>
            <Label htmlFor="tipoIngreso">Tipo de ingreso</Label>
            <Select id="tipoIngreso" {...register("tipoIngreso")}>
              <option value="empleado">Empleado</option>
              <option value="independiente">Independiente</option>
            </Select>
          </div>
        )}

        <div>
          <Label htmlFor="valorTotal">
            {esVivienda ? "Valor del inmueble (COP)" : "Valor del vehículo (COP)"} *
          </Label>
          <Input
            id="valorTotal"
            type="number"
            min={1}
            step="1"
            {...register("valorTotal", { required: true, min: 1 })}
            placeholder="300000000"
          />
          {errors.valorTotal && <p className="mt-1 text-xs text-red-600">Ingresa un valor válido.</p>}
          {esVivienda && valorTotal > 0 && (
            <div className="mt-3 rounded-xl border border-[#D8C8A6] bg-[#F7F3EA] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#80683F]">Cuota inicial sugerida</p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-2xl font-semibold text-[#13263A]">{formatCOP(valorTotal * porcentajeSugerido / 100)}</span>
                <span className="text-sm font-semibold text-[#80683F]">{porcentajeSugerido}% del inmueble</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {tipo === "leasing" ? "Referencia de cuota inicial del 20% para leasing habitacional." :
                  esVis ? "Por estar por debajo de $265 millones, se muestra una referencia de financiación de hasta el 80% (cuota inicial del 20%), sujeta a clasificación VIS y políticas de la entidad." :
                  "Referencia de cuota inicial del 30% para crédito hipotecario."}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="cuotaInicialPct">Cuota inicial (%)</Label>
            <Input
              id="cuotaInicialPct"
              type="number"
              min={0}
              max={90}
              step="1"
              {...register("cuotaInicialPct", { required: true, min: 0, max: 90 })}
            />
          </div>
          <div>
            <Label htmlFor="plazoMeses">Plazo (meses)</Label>
            <Input
              id="plazoMeses"
              type="number"
              min={1}
              max={plazoMaximo}
              step="1"
              {...register("plazoMeses", { required: true, min: 1, max: plazoMaximo, valueAsNumber: true })}
            />
            <p className="mt-1 text-xs text-slate-500">Máximo: {plazoMaximo} meses</p>
            {errors.plazoMeses && <p className="mt-1 text-xs text-red-600">El plazo máximo es {plazoMaximo} meses.</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="tasaEA">Tasa efectiva anual — E.A. (%) *</Label>
          <Input
            id="tasaEA"
            type="number"
            min={0.1}
            max={60}
            step="0.01"
            {...register("tasaEA", { required: true, min: 0.1, max: 60 })}
            placeholder="Ej: 13.5"
          />
          <p className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-400">
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            Usa la tasa que te indique tu entidad o pídenos una referencia actual por WhatsApp.
          </p>
          {errors.tasaEA && <p className="mt-1 text-xs text-red-600">Ingresa una tasa válida.</p>}
        </div>

        <Button type="submit" size="lg" className="w-full">
          Calcular
        </Button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        {!resultado ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-12">
            <p className="text-sm">Completa el formulario para ver tu estimación.</p>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <p className="text-xs text-slate-500">Cuota mensual estimada</p>
              <p className="text-3xl font-bold text-brand-DEFAULT">
                {formatCOP(resultado.cuotaMensual)}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-slate-500">Monto a financiar</dt>
                <dd className="font-semibold text-slate-900">{formatCOP(resultado.montoFinanciar)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Cuota inicial</dt>
                <dd className="font-semibold text-slate-900">{formatCOP(resultado.montoCuotaInicial)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Total a pagar</dt>
                <dd className="font-semibold text-slate-900">{formatCOP(resultado.totalPagado)}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Intereses totales</dt>
                <dd className="font-semibold text-red-600">{formatCOP(resultado.interesesTotales)}</dd>
              </div>
            </dl>

            <div className="rounded-xl bg-amber-50 border border-[#9BC5C9] p-4 text-xs text-amber-900 leading-relaxed">
              Esta es una <strong>estimación</strong> calculada con sistema de amortización francés y
              la tasa que ingresaste. No constituye una aprobación crediticia ni un compromiso de
              ninguna entidad financiera. Las condiciones reales dependen de tu perfil y de la
              entidad que apruebe tu solicitud.
            </div>

            <Button asChild size="lg" className="w-full">
              <a href={siteConfig.whatsapp.link} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Quiero asesoría con esta simulación
              </a>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
