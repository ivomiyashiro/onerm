# Changelog

All notable changes to this project are recorded in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- The rest on the iPhone lock screen and in the Dynamic Island: the brand's dark background over the blurred wallpaper, the time in lime and a bar that empties during the rest (#323).
- The logo plate rounds its two uncut corners like the primary button, in the app, the app icon, the splash and the notification icon.
- Training (S09): the rest closes on its own when it reaches zero, with a vibration, so the next set can be logged right away; there is no «¡Descanso terminado!» screen to close any more (#314).
- Training (S09): the rest no longer asks «¿Cuántas más podías hacer?» again for a set; the row of the set asks it once, and the rest only asks it during calibration (#292).

### Added

- «Press inclinado en máquina» now has a picture of its machine, with the weight stack, and a line on how to recognize it (#331).
- Training (S09): a set added with «Agregar serie» and not logged yet can be removed by swiping it left, with «Quitar» (#321).
- History (S18): swiping a workout left offers «Eliminar»; after D16 it leaves the history and the suggestions are recalculated (#322).
- New exercises: «Press inclinado en máquina» and «Vuelo posterior» with dumbbells, on a cable and on a machine (#328).
- How each exercise is done: «Cómo se hace» with numbered steps and «Errores comunes» for every exercise, a picture of the machine for the machine exercises, and «Ver un video», which opens YouTube (disabled offline). In the exercise detail (S17) and, in the workout, with ⓘ next to the swap button (S26). New exercise: «Press inclinado en máquina de discos» (#306).
- The rest counts down on the lock screen in an ongoing notification on Android, with the next set; «+15 s» and «Reiniciar» move it, «Saltear» removes it, and it goes away when the rest ends (#305).
- The rest counts down on the iPhone lock screen and in the Dynamic Island in a Live Activity, which says «¡Descanso terminado!» when it ends (#305).
- Routine editor (S15): reorder the days by holding one and dragging it sideways, with the same movement as the exercises; «Mover antes» and «Mover después» leave the day's menu and stay as actions for screen readers (#271).
- Entering an account on a phone with guest data: «Revisando tu cuenta…» shows while the account is checked, and «Sumar a mi cuenta» / «Descartar» show that they are working, instead of a frozen screen (#285).
- Sign in, sign up and new password (S02, S03, S24): show or hide the password with an eye inside the field instead of a separate button (#274).
- «Continuar con Google» on iPhone, when the build has an iOS client of Google (#273).
- Swiped rows (S09, S13, S15): the actions grow in with the finger, like iOS, filling the space the row uncovers, and the swiped row is tinted so it's clear which one they belong to (#268).
- Training (S09): swiping between exercises now follows the finger like turning a page, with an elastic stop at the first and last exercise and a short fade with «reduce motion» (#258).
- MVP specification, design and the Stage 1 deliverable.
- Phased implementation plan, working conventions, and issue and PR templates.
- App skeleton: navigation with the Inicio, Rutinas, Progreso and Perfil tabs, and every screen as a placeholder.
- Kinetic dark theme from the design, with the Archivo and JetBrains Mono fonts and the base components (buttons, load and reps steppers, fields, sheet, dialog, snackbar, empty states, loading skeletons and the backup status).
- Every UI text of the specification, in Spanish, centralized in one place.
- Local database on the phone, created on first launch and upgraded on every start; if preparing it fails, a screen offers to retry without losing data.
- Exercise catalog and the three routine templates (full body 2 and 3 days, upper/lower 4 days) bundled with the app, available offline from the first launch.
- Exercise search by name or alias, ignoring accents and case, with muscle and equipment filters; works offline.
- A larger exercise catalog: 203 exercises (from 22), with barbell, dumbbell, machine, cable, kettlebell and bodyweight variants, searchable in Spanish or English and available offline.
- Exercise detail with its muscles, equipment, description when there is one and a link to your progress once you trained it; and an About screen with the version and the credits (photos and fonts).
- Routines tab: your routines with the active one highlighted, and the templates with the one recommended for you. A template shows its days, exercises and the prescription for your goal, explains why it is built that way, with its criteria and their scientific sources, and can be adopted as your routine with one tap; a routine can be activated or deleted, never while a workout is in progress. Works offline.
- Home shows the next day of your active routine over a photo of its kind of day (legs, upper body or full body), with its exercises, sets and estimated time; without an active routine it offers to choose one of the templates or create your own.
- First launch: a welcome screen to start without an account, and three short questions (experience, goal and days per week) that can go back, be skipped and resume where you left them; then the recommended template for your answers, explained, to start with one tap, see the others or skip for now. Works offline.
- Profile: change your level, goal, days per week, weight unit and effort mode, and the weight steps of your gym per equipment and the bar weight; a new goal or level offers to adjust your routine's reps, effort and rest without touching its exercises. Works offline.
- Routine editor: create your own routine or edit one, with a name, days you can rename, reorder or remove, and exercises from the catalog with role, sets, rep range, reps in reserve, rest and notes; drag exercises by their handle or move them up or down, replace or remove them; the editor asks before leaving with unsaved changes, says which day is empty, warns about RIR 0 and about accessories before main exercises, and offers to activate a new routine. Works offline.
- Start a workout from the central button of the tab bar, on any tab: it starts the next day of your routine, or shows «Continuar» with the running time of the workout in progress. Home shows the suggested weight and reps of each exercise, or «Calibrar» the first time, with an icon for what changes; «Cambiar día» lists every day with when it was last done and starts any of them. Works offline.
- Log your workout set by set: each set comes prefilled with the suggestion and «Hecho» saves it with one tap and a short vibration; tap the current set to adjust the weight (with ± in your equipment steps or by typing it), the reps, a warm-up mark and how many more you could do, also per side for one-arm or one-leg exercises; tap a logged set to correct or delete it, with «Deshacer»; add an extra set; after the last set it moves on to the next exercise, and «Ver todos» jumps to any of them. Everything is saved on the phone at once and survives closing the app. Works offline.
- Each exercise of the workout says why it suggests that weight, in plain words for beginners and with the numbers for intermediate and advanced users; «¿Por qué?» shows the rule, the data it used (last time, effort, estimated max) and the principle behind it. The first time you do an exercise you choose the weight, answer how many more you could do, and the next set's weight is calculated from that. Works offline.
- Rest timer after each set: a full-screen countdown with +15 s, restart and skip, the set just done to answer how many more you could do, and what comes next; it can be minimized to a bar over «Hecho». When it ends the phone vibrates and, with the screen locked, a notification arrives on time if the phone allows exact alarms; the app asks for both permissions the first time and S09 says which one is missing. The screen stays on during the workout. Works offline.
- Workout: skip an exercise and come back to it later, or substitute it for today with another one from the catalog, the same muscle first; the substitute keeps the prescription and says what it replaces. Finish the workout from its menu or from the main button when nothing is left, with a warning when exercises have no sets; discard it after confirming. Finishing or discarding stops the rest. Works offline.
- Workout summary after finishing: duration, sets, exercises done, the records beaten today (heaviest load and estimated max, only for exercises done before), what was done in each exercise with its best set or «Salteado», and the next day. Opening the app goes back to the workout in progress, with the rest's real time left; one started more than 12 hours ago asks whether to finish it (ending at its last set), continue or discard it. Works offline.
- Progress: the history of finished workouts by month, with duration, sets and records, and «Empezar el próximo» when there are none. Each workout opens its detail with its sets, records, substitutes and skipped exercises; editing it corrects, adds or deletes sets, or deletes the whole workout after confirming, and the suggestions, records and next day follow at once. Works offline.
- Exercise progress: the estimated max over time (hollow points when approximate, the record in lime) for 4 weeks, 3 months or everything, with the records, the best set of each workout and, without an estimate, the reps of the best set; bodyweight exercises follow their reps. The weekly volume per muscle, with the reference at 10 sets and earlier weeks. Works offline.
- Optional account: create it with an email and a password, or sign in, from the welcome screen or from Profile; the session is kept encrypted on the phone, also without a connection. Profile shows your email and «Cerrar sesión», which warns about changes not backed up (D03) and asks you to finish your workout first (D14). Backing up and restoring your data comes with the sync. If the server ends your session, Profile says so and lets you sign back in (only with the same account); your data stays. After your first finished workout as a guest, and then at most once a week, the summary invites you to create an account.
- Forgot your password: «Olvidé mi contraseña» sends a link to your email (the answer is the same whether the account exists or not); opening it on the phone lets you choose a new password and signs you in. An expired or used link says so and offers to ask for another one.
- Continue with Google: from the sign-in and sign-up screens you can enter with your Google account. If that email already has an account with a password, the app tells you to use the password and never links the two.
- When the session of your account expires, Profile names it and «Volver a entrar» comes with your email filled in.
- Your guest data joins your account: signing in or creating an account on a phone used as a guest moves your routines and workouts to it. If both the phone and the account have data, «¿Sumamos tus datos a la cuenta?» lets you add them (nothing of the account is replaced, its profile and active routine stay), discard them after confirming, or cancel and stay as a guest. If the app closes halfway, it resumes when it opens again; without a connection it tries again when the connection returns or the app comes back.
- Automatic backup for accounts: what you change is uploaded on its own a few seconds later, when the app opens or comes back, and when the connection returns; without a connection nothing changes and it is retried later, never in the background. A workout in progress is uploaded when you finish it. Changes made on another phone of the same account arrive with the next sync, and a delete always wins. If the server rejects a change, the rest are uploaded anyway. Signing out first backs up your pending changes («Respaldando tus datos…») and only warns (D03) about the ones left. The exercise catalog updates from the server, for guests too.
- Backup status in Profile: «Respaldado · hace 2 min», «Respaldando…», the changes waiting (with or without connection), the ones the server rejected, a network error with «Reintentar», a workout that is backed up when finished, an expired session and an outdated app. Inicio shows a discreet notice of the changes not backed up yet.
- Changes the server rejected: «Ver» in Profile lists them, each by the record it is about; tapping one says why and offers «Reintentar» or «Descartar este cambio», which goes back to the saved version or, if it was never uploaded, deletes it together with the records that depend on it (and says how many).
- Restoring your data: signing in on a phone without data downloads your account with «Restaurando tus datos…», how many records of the total and the percentage; the app opens as soon as your profile arrives and the rest keeps downloading, with «Faltan datos por restaurar» in Inicio until it ends. If the connection is cut, what arrived stays, «Continuar» goes on and the restoration finishes by itself. A new account goes on to the onboarding.
- «Respaldar ahora» in Profile backs up and brings the other phone's changes at once, when backed up or with changes waiting and a connection. What you did on another phone appears when the app opens or comes back, and the history, next day and suggestions follow it.
- Progress: with an account, a workout not backed up yet says «Pendiente» in the history until it is.
- Workout: swipe the exercise sideways to go to the next or the previous one, to correct the sets of an exercise already done.
- `device:android` and `device:ios` (and their `:release` variants) build, install and open the app on a connected phone with one command.

### Changed

- Reordering the exercises of a routine in the editor now moves: while one is dragged the others make room, and on drop it settles with a short spring (or at once with «Reducir movimiento»); «Subir» and «Bajar» glide too. The help text under the list and the «Los ejercicios principales suelen ir primero…» notice are gone (#261).
- In the routine editor, «Agregar ejercicio» moves to the header of the exercise list («Ejercicios · 6» with «+ Agregar»), so a day with many exercises no longer needs scrolling to add one more.
- Inicio has a new look: the day on a lime card with «Empezar» right there (or «Continuar»), its time, exercises and sets; this week day by day; and each exercise numbered with its main muscle, its prescription, the suggestion and what changes against last time («↑ 5 kg», «+1 rep», «Igual»). A day name now has up to 20 characters, so it fits the card. It comes in once, still with «reduce motion».
- The workout summary feels like a finish: a done mark that draws itself, the total load lifted as the big number (counting up; the duration when everything was bodyweight), the records first with the trophy shining once, a chip per set in each exercise, the next workout as a card and a success vibration. The entrance runs once and not at all with «reduce motion».
- Text uses the Geist font; numbers and the «DÍA A» display stay in Archivo, so they stand out more.
- Adding an exercise to a routine takes two steps: pick it, then its sets, reps, effort and rest already filled in («Listo», or close to keep them). The prescription sheet is shorter: role, notes, replace and remove fold under «Más opciones». It scrolls without a scroll bar when it doesn't fit.
- Swipe a row left to edit or delete it, in your routines, the exercises of the routine editor and the sets of the workout; screen readers get the same actions. The routine editor reorders only with the handle (no arrows).
- The full-screen rest closes by pulling it down too, and its button is now an «X». Inicio no longer shows a «Calibrar» pill in today's list; the calibration is explained inside the exercise.
- Set sheet: a load still to choose shows a grey 0 instead of «—», and asks for it only when confirmed; under the load, the last one you logged in that exercise. Load and reps keep their ± buttons level.
- Bottom sheets float over the screen, inset from its edges and with every corner rounded.
- App icon and opening with the brand mark: the lime plate on Android (adaptive and themed) and iPhone (light, dark and tinted), and a splash that takes over from the system's without a jump, grows a halo while the data opens and fades into the app (only a fade with «reduce motion»).
- Sheets, dialogs and the full-screen rest: the dark background fades in place while the sheet slides up, and a «…» button can be tapped again as soon as its sheet closes, without waiting for the animation.
- The exercise in a workout has no «…» menu: the swap button by its name substitutes it, «Agregar serie» under the last set adds one with the same values, and skipping it is just moving on to the next one (it shows as skipped when the workout ends without sets in it).
- Motion in the moments that repeat most: «Hecho» and the ± discs sink and spring back, the load and reps roll the way they changed, the set just logged fades in done while the next one lights up, the minimized rest rises over «Hecho», the rest ring pulses once with a halo when the rest ends, the tab pill slides to the new tab while the screens cross-fade, the S20 chart draws its line, and the weekly volume bars grow one after the other. Nothing loops, and with «reduce motion» only the changes of state remain.

### Fixed

- The first load of a set, after the app opens, no longer shows up out of place or black on Android (#384).
- Template (S14): on Android, confirming «Usar esta rutina» to replace the active routine no longer closes the app; the copy is active and Inicio shows its first day (#380).
- Set sheet (S10): on Android, the grey «0» of a load still to choose sits under «Carga», in line with «kg», instead of over the label (#378).
- Training (S09): tapping «Hecho» twice quickly no longer skips the rest it just started; «Saltear descanso», in the same place, waits a moment before it responds (#372).
- Suggestions: the line that asks for extra reps before a big jump is now plain Spanish. The percents of an increase or a reentry showed a wrong number with many decimals («+0.125 %»): they now show the whole percent («+13 %») (#320).
- Training (S09): on iOS, swiping to another exercise from a set, after closing a sheet like «¿Por qué?», no longer opens the set sheet as well (#317).
- «Errores comunes» (S17, S26): a long mistake wraps onto the next line, under its own text, instead of being cut off (#319).
- Sheets: the title and the «✕» are centred on the same line, and the header lines up with the sheet's content instead of sitting further in (#318).
- The rest-end notification shows the OneRM plate in the Android status bar, tinted with the yellow accent, instead of a generic square (#293).
- Routine editor: with many days, the pills fade out before the «⋯» button instead of being cut off next to it (#272).
- Routine editor (S15): with the keyboard open, an exercise's sheet shows the field being filled and the «Listo»/«Guardar» button, now fixed at the bottom of the sheet; on Android, «Siguiente» on the keyboard goes from the sets to the minimum and maximum reps (#270).
- The drawers no longer take over the whole screen when their content is tall (for example «Elegir día» with many exercises): they stop below the top of the screen and the content scrolls, with the title and the button fixed (#280).
- In the background the app no longer wakes the main thread on every frame: the animation library asked for a new frame all the time, even with nothing animating (patched in `react-native-worklets`); background CPU went from ~8 % to ~0.5 % in the emulator (#182).
- After finishing an exercise with «Hecho», the workout goes on with the next one ahead even if you only looked at it on the way; the ones left behind are still not asked for again.
- On iPhone, coming back to a tab from Perfil no longer leaves it black.
- A swiped row closes by itself when you leave its screen: change tabs and come back, and it is closed.
- Swiping a row looks like iOS: the card moves whole, with its four corners, and its actions come in beside it as round buttons.
- On iPhone, swiping a set no longer opens «Editar serie»; the swipe offers only «Eliminar» (tap the set to edit it). Routines lose the «⋯»: tap one to edit it, swipe it to activate or delete it.
- On Android, «Finalizar igual» no longer closes the app: it opens the summary.
- Moving on from an exercise without sets no longer sends you back to it: «Hecho» carries on with the others and then offers «Finalizar», which still lists what was left.
- A set at 0 kg adds no load to the summary's total load: with only those, the summary shows the duration.
- Inicio's week counts the days you trained, like your goal: two workouts on one day count once.
- With a workout in progress, Inicio's card shows that day, not the one that would come next.
- Visual details on iPhone: every button shares one corner radius; text fields center their text; the central tab button's shadow is no longer cut; the welcome photo is sharp on high-density screens; «Continuar con Google» shows the Google logo.
- On iPhone the load of a set no longer shows cut when it gains a digit: going from 5 to 10 kg with «+» showed «1».
- On iPhone the rest notifications are asked once, with the system prompt alone, instead of our explanation followed by the system's.
- Routine editor: each day has a visible «…» with its options, so a day can be removed while creating a routine too; removing one with exercises asks first.
- Rest notice: «Activar» in the workout shows the system prompt when the phone never asked (after «Ahora no»), instead of opening the settings, where iPhone has no notifications option for the app yet. The notice also appears right after «Ahora no».
- Workout on iPhone: the screen no longer stops responding when a set is confirmed from «Ajustar serie» or sheets are opened and closed quickly; sheets and dialogs are drawn over the screen instead of as separate system windows.
- On an iPhone with iOS 27 the app closed as soon as it opened; it now starts normally.
- A profile made on the phone while your account was still being restored (or before signing in) no longer replaces the one your account already had; it only goes up if the account had none.

- Perfil shows whether the rest notifications can arrive with the screen locked, and leads to the phone settings or to allow exact alarms when one is missing.
- Finishing a workout without any logged set now offers to discard it, so the next day doesn't move and the history doesn't get an empty workout.
- With a long history (1,000 workouts), logging a set no longer reads the whole history again, and the app starts faster.
- Typing the load of a calibration set started after the «—» shown in the field, so the set could not be logged.
- The estimated max shows one decimal, as an estimate.
- Recovering a password says «Enviando…» while it sends, instead of «Enlace enviado» before the link was sent.
- iOS: the display titles keep the accent of an uppercase letter («DÍA A»), the notification permission is asked over the rest screen, and the app no longer fails at startup without a Google client for iOS.
- The rest says «Siguiente: {ejercicio} · primera vez» when the next exercise has no load yet, instead of «· × 8».
- On iOS without a Google client of its own, «Continuar con Google» is not shown instead of always failing.
- Coming back to the app, the rest and the workout time are right from the first frame, and a rest that ended in the background no longer vibrates on return (its notification already said so).
- The rest countdown and the workout time stop ticking while the app is in the background, so Android no longer closes the app for using the CPU; and the app no longer checks the internet with periodic requests.
- A backup request without an answer gives up after 15 s and is retried, so a request stuck when the network changes no longer holds the backup back.
- The time of the central button past an hour fits its disc instead of ending in «…».
- Accessibility: every touch target is at least 48 dp (section tabs, effort options, text fields, switches and «¿Por qué?»), and a switch toggles by tapping anywhere on its row. TalkBack no longer stops on the dark background behind sheets, reads which set a row is and whether it is done, names the day of «Empezar» and the time of «Continuar entrenamiento», and the rest's time is a button. With the system font at 150 % the tab bar and the load and reps labels stay in one line.
