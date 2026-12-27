# Maestro

- `src/app.js` המסכים והלוגיקה. `src/store.js` כניסה, שמירה וקישורים. `firestore.rules` ההרשאות.
- `npm install`, ואז `npm test` (דורש Java ו-Python עם Playwright) או `npm run build`.

## פריסה
1. ב-console.firebase.google.com פותחים פרויקט, ובו: Authentication עם Google, ו-Firestore במצב production באזור me-west1 (תל אביב) או europe-west1.
2. מוסיפים אפליקציית Web ומקשרים אותה ל-Hosting.
3. `npx firebase login`, `npx firebase use --add`, `npm run deploy`.

הגדרות Firebase נטענות לבד מ-Hosting, ואין מפתחות בקוד.

## עוד לא קיים
מייל עם עותקים, מסמך מזהה או קוד לטלפון, התראות לטלפון, מדיניות פרטיות ותנאי שימוש.
