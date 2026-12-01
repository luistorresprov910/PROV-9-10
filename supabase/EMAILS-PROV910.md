# Correos profesionales de PROV 9:10

## Confirmación de cuenta: usar código OTP (recomendado)

El registro de la web ahora muestra un campo para introducir el código de confirmación. Para que funcione, hay que cambiar la plantilla de confirmación de Supabase a una plantilla que incluya `{{ .Token }}` y no use `{{ .ConfirmationURL }}`.

1. Abre [Supabase Auth Email Templates](https://supabase.com/dashboard/project/mbhssbfjwraphbcaqmwd/auth/templates).
2. En **Confirm signup / Confirmar registro**, cambia el asunto a: **Confirma tu correo para PROV 9:10**.
3. Copia el contenido completo de `supabase/templates/confirmation.html` en el editor HTML.
4. Guarda los cambios.
5. Comprueba en **Authentication → URL Configuration** que la URL principal sea `https://luistorresprov910.github.io/PROV-9-10/` y que esté permitida `https://luistorresprov910.github.io/PROV-9-10/index.html`.

El OTP evita que los escáneres automáticos de enlaces de algunos proveedores de correo consuman el enlace de un solo uso antes de que el usuario lo abra. El frontend verifica el código con `supabase.auth.verifyOtp({ email, token, type: 'email' })`.

## Recuperación de contraseña

En **Reset password / Recuperar contraseña**, usa el asunto **Restablece tu contraseña de PROV 9:10** y pega `supabase/templates/recovery.html`.

## Remitente profesional (SMTP)

La plantilla cambia el diseño del mensaje, pero no cambia por sí sola el remitente. Los registros del proyecto muestran que actualmente Supabase envía desde `noreply@mail.app.supabase.io`, con su SMTP compartido. Para enviar como `PROV 9:10` y desde una dirección propia hace falta configurar un proveedor SMTP de producción (por ejemplo Resend, Postmark o Brevo) en **Authentication → SMTP Settings**.

No uses el SMTP compartido de Supabase para producción: tiene límites estrictos y no está pensado para enviar a clientes. Configura primero un dominio de correo que controles, publica los registros DNS de autenticación (SPF, DKIM y DMARC según indique el proveedor) y después configura el remitente, por ejemplo `cuentas@TU-DOMINIO`. No inventes ni copies registros DNS de ejemplo: utiliza los valores exactos que te entregue tu proveedor.

## Klaviyo: campañas y automatizaciones

La plantilla **PROV 9:10 — Bienvenida de marca** ya se ha actualizado con el logotipo oficial, paleta crema/negro/dorado, jerarquía tipográfica, botón de colección, versión de texto y enlace de baja. Se encuentra en [Klaviyo Email Templates](https://www.klaviyo.com/email-editor/Yxggfa/edit).

El nombre de remitente actual de Klaviyo es **Luis Torres** y el correo remitente es una dirección Gmail. En **Settings → Email → Sender information / Sender preferences**, cambia el nombre visible a **PROV 9:10**. Para una identidad de envío profesional y mejor entregabilidad, verifica un dominio propio de envío en Klaviyo y úsalo en las campañas. El dominio debe ser de tu propiedad y requiere publicar los DNS exactos que Klaviyo genere.

La plantilla es solo un diseño reutilizable; no activa campañas ni automatizaciones. No se ha enviado ninguna campaña.
