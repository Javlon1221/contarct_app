import React, { useRef } from "react";
import html2pdf from "html2pdf.js";
import { useStudents } from "../../api/hook/useStudents";

const ContractKIUT = () => {
  const contractRef = useRef(null);
  const { getStudentsbyId } = useStudents()

  const handleDownload = () => {
    const opt = {
      margin:       [10, 10, 10, 10], // mm
      filename:     "Contract_2022-ISE-096-3_Jalilov-Javlonbek.pdf",
      image:        { type: "jpeg", quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
      jsPDF:        { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak:    { mode: ["css", "legacy"] }
    };
    html2pdf().set(opt).from(contractRef.current).save();
  };

  return (
    <>
    
      (
    
        

        <div className="min-h-screen bg-gray-100 py-6">
          {/* style: PDF sahifalash uchun */}
          <style>{`
            .page-break { page-break-before: always; }
            .contract h1, .contract h2 { margin: 0; }
            .contract p, .contract li, .contract td { line-height: 1.5; }
            .contract table { border-collapse: collapse; width: 100%; }
            .contract td, .contract th { border: 1px solid #e5e7eb; padding: 6px 8px; vertical-align: top; }
          `}</style>

          <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
            {/* Actions */}
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold">KIUT — Shartnoma (Kontrakt)</h1>
              <button
                onClick={handleDownload}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition"
              >
                PDF yuklab olish
              </button>
            </div>

            {/* Contract body */}
            <div ref={contractRef} className="contract text-sm text-gray-900">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold">
                    Тўлов контракт асосида мутахассис тайёрлашга
                  </div>
                  <div className="font-bold">КОНТРАКТ № 2022/ISE-096/3</div>
                </div>
                <div className="text-right">
                  <div>2024 йил “25” август</div>
                  <div>Тошкент шаҳри</div>
                </div>
              </div>

              <p className="mb-2">
                “Тошкент Кимё Халқаро Университети” МЧЖ (кейинги ўринларда матнда
                “Университет” деб юритилади) номидан Устав асосида иш юритувчи ректор
                <strong> АХМEДЖАНОВ КАРИМЖОН БАКИДЖАНОВИЧ</strong> бир томондан, ва
                <strong> JALILOV  JAVLONBEK  UTKIR O'G'LI</strong> (абитуриентнинг фамилияси, исми ва шарифи)
                (кейинги ўринларда матнда “Талаба” деб юритилади), шунингдек
                “Тўловчи” иштирокида (биргаликда “Тарафлар” деб аталишади) мазкур контрактни туздилар.
              </p>

              {/* 1. Контракт предмети */}
              <h2 className="font-bold mt-4 mb-1">1. Контракт предмети</h2>
              <p className="mb-2">
                1.1. Университет Ахборот тизимлар мухандислиги таълим йўналиши бўйича кундузги таълим шаклда
                бакалавр қилиб тайёрлаш дастури бўйича ўқув жараёнини (“Ўқитиш”) амалга ошириш мажбуриятини ўз
                зиммасига олади, Талаба/Тўловчи Университет томонидан тасдиқланган тарифлар бўйича тақдим
                этиладиган хизматларни тўлаш мажбуриятини олади.
              </p>
              <table className="mb-3">
                <tbody>
                  <tr>
                    <td className="w-1/2">Ўқиш муддати</td>
                    <td>4 йил</td>
                  </tr>
                  <tr>
                    <td>Ўқув курси</td>
                    <td>3-курс</td>
                  </tr>
                </tbody>
              </table>

              {/* 2. Ҳуқуқ ва мажбуриятлар */}
              <h2 className="font-bold mt-3 mb-1">2. Тарафларнинг ҳуқуқ ва мажбуриятлари</h2>
              <p className="mb-2 font-semibold">2.1. Университет мажбуриятлари:</p>
              <ul className="list-disc pl-6 mb-2">
                <li>2.1.1. Қонунлар ва Уставга мувофиқ зарур шарт-шароитлар яратиш.</li>
                <li>2.1.2. Талабалар ҳуқуқларини таъминлаш ва мажбуриятлар бажарилишини назорат қилиш.</li>
                <li>2.1.3. ДТС талаблари даражасида мутахассис тайёрлаш.</li>
                <li>2.1.4. Тўлов миқдори тўғрисида ўз вақтида хабар бериш.</li>
                <li>2.1.5. Имтиҳонларни қайта топшириш/бошқа хизматлар учун қўшимча шартномалар бериш.</li>
              </ul>

              <p className="mb-2 font-semibold">2.2. Университет ҳуқуқлари:</p>
              <ul className="list-disc pl-6 mb-2">
                <li>2.2.1. Мажбуриятлар бажарилиши устидан мониторинг олиб бориш.</li>
                <li>2.2.2. Машғулотлар жадвалига ўзгартириш киритиш, заруратда онлайнга ўтиш.</li>
                <li>2.2.3. Тўлов кечиккан ёки ички-тартиб бузилганда чоралар қўллаш ва ўқишдан четлатиш.</li>
              </ul>

              <p className="mb-2 font-semibold">2.3. Тўловчи мажбуриятлари:</p>
              <ul className="list-disc pl-6 mb-2">
                <li>2.3.1. Тўлов мақсадига ФИШ, контракт рақами ва санасини кўрсатиш.</li>
                <li>2.3.2. Имконият бўлмаганда ёзма равишда хабардор қилиш; акс ҳолда контрактни бекор қилиш ҳуқуқи.</li>
                <li>2.3.3. Талаба ва Тўловчи ўзаро муносабатларини алоҳида келишади.</li>
                <li>2.3.4. Талаба ва Тўловчи бир шахс бўлиши мумкин.</li>
              </ul>

              <p className="mb-2 font-semibold">2.4. Талаба мажбуриятлари:</p>
              <ul className="list-disc pl-6 mb-2">
                <li>2.4.1. Қонун, Устав ва тартиб қоидаларига риоя қилиш.</li>
                <li>2.4.2. Ички тартиб, интизом ва хулқ-атвор қоидаларига амал қилиш.</li>
                <li>2.4.3. Мол-мулкка эҳтиёткорлик ва зарарни қоплаш.</li>
                <li>2.4.4. Контракт маблағларини ўз вақтида тушириш чораларини кўриш.</li>
                <li>2.4.5. contract.kiut.uz орқали электрон шартномани олиш ва тўлов амалга оширилса шартларга розилик.</li>
                <li>2.4.6. Тўлов тасдиқловчи ҳужжатни бухгалтерияга тақдим қилиш.</li>
                <li>2.4.7. Бошқа келишилган шартлар.</li>
                <li>2.4.8. Паспорт/манзил/алоқа ўзгарса 5 кун ичида хабар бериш.</li>
                <li>2.4.9. Қўшимча хизматлар учун тўловларни амалга ошириш.</li>
                <li>2.4.10. Ўқиш даврида Ўзбекистонда бўлиш ва рухсатсиз чет элга чиқмаслик.</li>
              </ul>

              <p className="mb-2 font-semibold">2.5. Талаба ҳуқуқлари:</p>
              <ul className="list-disc pl-6 mb-2">
                <li>2.5.1. ДТС ва Университет талабларига мос билим олиш.</li>
                <li>2.5.2. Муҳокамаларда иштирок этиш ва ўз фикрини эркин ифода этиш.</li>
                <li>2.5.3. Ўқитувчилар ва ходимлардан ёрдам олиш.</li>
              </ul>

              {/* Page break */}
              <div className="page-break"></div>

              {/* 3. Ҳисоб-китоб */}
              <h2 className="font-bold mt-3 mb-1">3. Ҳисоб-китоб қилиш тартиби</h2>
              <ul className="list-disc pl-6 mb-2">
                <li>3.1. 2024–2025 ўқув йили ӱчун умумий тўлов: <strong>26 000 000 сўм</strong>.</li>
                <li>3.2. Нарх ўзгариши мумкин — қўшимча келишув тузилади.</li>
                <li>3.3. Тўлов тартиби:
                  <ul className="list-disc pl-6">
                    <li>3.3.1. 2024 йил 01 октябргача — камида 50%;</li>
                    <li>3.3.2. 2025 йил 01 мартгача — қолган қисм.</li>
                  </ul>
                </li>
                <li>3.4. Тўлов куни — банк ҳисобга тушган кун.</li>
                <li>3.5. Истеҳоcга кўра муддатидан олдин тўланиши мумкин.</li>
                <li>3.6. Муддат бузилса — талабалар сафидан чиқаришга ҳақли.</li>
                <li>3.7. Университет ташаббуси билан четлатилганда аввалги тўловлар қайтарилмаслиги (кўрсатилган хизматлар учун ҳисоб-китоб сақланади).</li>
                <li>3.8. Қайтаришда 100 000 сўм услуга ушлаб қолинади (қабул буйруғигача).</li>
              </ul>

              {/* 4. Бекор қилиш */}
              <h2 className="font-bold mt-3 mb-1">4. Контрактни бекор қилиш</h2>
              <ul className="list-disc pl-6 mb-2">
                <li>4.1.1. Тарафларнинг ўзаро розилиги билан.</li>
                <li>4.1.2. Ички тартиб бузилганда четлатиш.</li>
                <li>4.1.3. Шартлар бажарилмаса.</li>
                <li>4.1.4. Узрли сабаблар билан талаба ташаббусига кўра.</li>
                <li>4.1.5. Университет/тўловчи ташкилот тугатилса (янги контракт расмийлаштирилади).</li>
                <li>4.1.6. Қарзлар қоплангандан сўнг ҳужжатлар қайтарилади.</li>
              </ul>

              {/* 5. Қўшимча шартлар */}
              <h2 className="font-bold mt-3 mb-1">5. Қўшимча шартлар</h2>
              <ul className="list-disc pl-6 mb-2">
                <li>5.1. Жавобгарлик амалдаги қонунчилик ва ички ҳужжатлар асосида.</li>
                <li>5.2. Форс-мажор ҳолатларда жавобгарлик чоралари қўлланмайди (интернет йўқлиги — форс-мажор эмас).</li>
                <li>5.3. Четлатиш тўлов мажбуриятидан озод этмайди.</li>
                <li>5.4. Академик қарз бўлса — тегишли қисми қўшимча тўланади.</li>
                <li>5.5. Ҳар семестр ҳисоб-фактура/далолатнома тайёрланади (имзолаш ихтиёрий, тўловчи билан тузилмайди).</li>
                <li>5.6. Контракт имзоланган/электрон олинган кундан кучга киради.</li>
                <li>5.7. Низолар — келишув йўли билан, бўлмаса амалдаги қонунлар бўйича.</li>
              </ul>

              {/* Rekvizitlar */}
              <h2 className="font-bold mt-3 mb-1">Тарафларнинг юридик манзиллари</h2>
              <table className="mb-3">
                <tbody>
                  <tr>
                    <td className="w-1/2"><strong>Тўлов олувчи:</strong><br/>“ТОШКЕНТ КИМЁ ХАЛҚАРО УНИВЕРСИТЕТИ” МЧЖ</td>
                    <td>
                      Почта манзили: Тошкент ш., Яккасарой тумани, Усмон Носир кўчаси, 156 уй<br/>
                      Тел: +998 (78) 129-40-40 (120)<br/>
                      Ҳ/р: 2020 8000 8009 0096 3001, АИТБ “ИПАК ЙЎЛИ” банки, Яккасарой филиали<br/>
                      МФО: 01028, ОКЭД: 85420, СТИР: 305 652 539
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Тўловчи (юридик шахс):</strong></td>
                    <td>_______________________________<br/>Почта манзили: ___________________<br/>Ҳ/р: __________________ Банк: ____________<br/>МФО: _________ СТИР: ____________</td>
                  </tr>
                  <tr>
                    <td><strong>Тўловчи (жисмоний шахс):</strong></td>
                    <td>Ф.И.О: _________________________<br/>Паспорт: _____ № ________________<br/>“___” _________ йил _____________, ______ тумани ИИБ<br/>Почта манзили: __________________</td>
                  </tr>
                </tbody>
              </table>

              {/* Imzo bloklari */}
              <div className="grid grid-cols-2 gap-6 my-6">
                <div>
                  <div className="font-semibold mb-1">Тўловчи</div>
                  <div>Талаба Ф.И.Ш: __JALILOV__ __JAVLONBEK__ __UTKIR O'G'LI__</div>
                  <div>Паспорт серияси ва номери: ____AD1338012____</div>
                  <div>Қачон ва ким томонидан берилган: “___” ________ йил _________, ______ тумани ИИБ</div>
                  <div>ПИНФЛ: ________________________</div>
                  <div className="mt-6">Имзо: ____________________</div>
                </div>
                <div>
                  <div className="font-semibold mb-1">Талаба</div>
                  <div>JALILOV.J.U</div>
                  <div className="mt-6">Имзо: ____________________</div>
                </div>
              </div>

              {/* Schyot (hisob) */}
              <div className="page-break"></div>
              <h2 className="font-bold mt-2 mb-1">ТОШКЕНТ Ш., “ИПАК ЙЎЛИ” АИТ БАНКИ Яккасарой филиали</h2>
              <table className="mb-3">
                <tbody>
                  <tr>
                    <td className="w-1/2">Банк получателя / МФО</td>
                    <td>01028</td>
                  </tr>
                  <tr>
                    <td>ИНН / ОКЭД</td>
                    <td>305652539 / 85420</td>
                  </tr>
                  <tr>
                    <td>Счёт № (Ҳ/р)</td>
                    <td>20208000800900963001</td>
                  </tr>
                  <tr>
                    <td>Получатель</td>
                    <td>“ТОШКЕНТ КИМЁ ХАЛҚАРО УНИВЕРСИТЕТИ” МЧЖ</td>
                  </tr>
                  <tr>
                    <td>Счет на оплату №</td>
                    <td>2022/ISE-096/3</td>
                  </tr>
                  <tr>
                    <td>Покупатель (ПИНФЛ)</td>
                    <td>_________________ JALILOV JAVLONBEK UTKIR O'G'LI</td>
                  </tr>
                  <tr>
                    <td>Договор</td>
                    <td>№ 2022/ISE-096/3 от “25” август 2024 года</td>
                  </tr>
                </tbody>
              </table>

              <table className="mb-3">
                <thead>
                  <tr>
                    <th>№</th>
                    <th>Товар / Хизмат</th>
                    <th>Кол-во</th>
                    <th>Ед.</th>
                    <th>Цена</th>
                    <th>Сумма</th>
                    <th>Ставка НДС</th>
                    <th>Сумма НДС</th>
                    <th>Итого</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>За обучение Университета</td>
                    <td>1</td>
                    <td>Сум</td>
                    <td>0</td>
                    <td>0</td>
                    <td>-</td>
                    <td>0</td>
                    <td>0</td>
                  </tr>
                </tbody>
              </table>

              <p className="mb-1">
                Итого: Всего наименований 1, на сумму _______________________________ сум  
                ____________________________________________ сум 00 тийин
              </p>

              <div className="grid grid-cols-2 gap-6 mt-6">
                <div>
                  <div className="font-semibold mb-1">Плательщик</div>
                  <div>Ф.И.О.: ________________________</div>
                  <div>Подпись: ________________________</div>
                </div>
                <div>
                  <div className="font-semibold mb-1">Студент</div>
                  <div>JALILOV.J.U</div>
                  <div>Подпись: ________________________</div>
                </div>
              </div>
            </div>
            {/* /contract */}
          </div>
        </div>
      )
    </>
  );
};

export default ContractKIUT;
