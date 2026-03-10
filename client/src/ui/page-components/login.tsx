import { Dispatch, SetStateAction, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TFunction } from "i18next";
import { Trans, useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

import { root } from "../utils/dataTypes";

type UserLogginProps = {
  logged: boolean;
  setIsLogged: Dispatch<SetStateAction<boolean>>;
  setStartApp: Dispatch<SetStateAction<boolean>>;
};
function UserLoggin({ logged, setIsLogged, setStartApp }: UserLogginProps) {
  const [showForm, setShowForm] = useState(false);
  const [i18n] = useTranslation("home");
  const container = useRef<null | HTMLDivElement>(null);
  const title = useRef<null | HTMLHeadingElement>(null);

  return (
    <>
      {showForm ? <RegisterFrom i18n={i18n} setIsLogged={setIsLogged} /> : null}
      <main className="w-full h-full" ref={container}>
        {/* Fondo de gradientes */}
        <div className="absolute w-full h-full bg-[linear-gradient(#000_5%,#413F7A_23%,#42378a_25%,#413F7A_29%,#000_54%)]">
          <div
            className="absolute bottom-0 w-full h-[min(13%,75px)] rounded-[100%_100%_0px_0px] shadow-[0px_0px_25px_10px_#413F7A,0px_0px_50px_30px_#413F7A88] bg-[radial-gradient(#424e6a_30%,#413F7A_70%)] blur-xl"
            role="complementary"
            aria-hidden="true"
          ></div>
        </div>

        {/* Estructura de la interfaz */}
        <div className="relative w-screen h-screen grid grid-rows-[5%_43%_calc(52%-min(13%,75px))_min(13%,75px)]">
          <div role="complementary"></div> {/* Ocupa el espacio vacío */}
          <div className="grid grid-rows-[1fr_auto] [&>div]:flex [&>div]:justify-center [&>div]:items-center">
            {/* Icono de inicio */}
            <div className="[&>div]:bg-[radial-gradient(circle_at_30%_30%,#b597ff,#6b77ff,#2e2b80)] [&>div]:aspect-square [&>div]:rounded-full">
              <div></div> {/* */}
              <div className="h-[50%] shadow-[inset_0_0_20px_#fff,0_0_120px_20px_#a6acd7] grid place-content-center">
                <span className="icon-[mdi-light--home] text-blue-100 text-7xl"></span>
              </div>
              <div></div> {/* */}
            </div>

            {/* Botón de inicio */}
            <div className="-translate-y-full">
              <button className="bg-[#524F8b] text-white p-[3px_9px_3px_5px]! shadow-[inset_0_0_4px_#fff] rounded-full flex items-center gap-1">
                <span
                  className="material-symbols-outlined bg-[radial-gradient(circle_at_30%_30%,#b597ff,#6b77ff,#2e2b80)] rounded-full p-0!"
                  translate="no"
                >
                  Info
                </span>
                <span>{i18n("userLogin.interface.infoBtn")}</span>
              </button>
            </div>
          </div>
          {/* Titulo y parrafo */}
          <div className="flex flex-col gap-2.5 justify-center items-center">
            <div className="w-fit bg-[linear-gradient(0deg,#fff,#7d7992)] bg-clip-text">
              <h1 className="text-transparent text-4xl text-center" ref={title}>
                <Trans ns="home" i18nKey={"userLogin.interface.title"} components={{ br: <br /> }} />
              </h1>
            </div>
            <p className="text-gray-400">{i18n("userLogin.interface.paragraph")}</p>
          </div>
          {/* Botón de iniciar sesión o Abrir */}
          <div className="flex justify-center items-center gap-3.5 [&>button]:h-[min(75%,40px)] [&>button]:border [&>button]:border-gray-300 [&>button]:rounded-full *:text-amber-50">
            <button className="material-symbols-outlined text-2xl! aspect-[1.2/1]" onClick={() => history.back()}>
              Arrow_Back
            </button>
            {logged === false ? (
              <RegisterBtn
                showForm={showForm}
                setShowForm={setShowForm}
                textRegister={i18n("userLogin.interface.RegisterBtn")}
              />
            ) : (
              <StartAppBtn setStartApp={setStartApp} />
            )}
          </div>
        </div>
      </main>
    </>
  );
}
// Arrow_Forward, Chevron_right
// #4C48BB, #AB83F8
type RegisterBtnProps = {
  setShowForm: Dispatch<SetStateAction<boolean>>;
  showForm: boolean;
  textRegister: string;
};
function RegisterBtn({ showForm, setShowForm, textRegister }: RegisterBtnProps) {
  const registerBtn = useRef<null | HTMLButtonElement>(null);
  const iconPerson = useRef<null | HTMLSpanElement>(null);
  const iconArrow = useRef<null | HTMLSpanElement>(null);
  const wait = useRef<null | HTMLSpanElement>(null);

  function handleClick(): void {
    if (wait.current && iconPerson.current && iconArrow.current) {
      const iconClasses = showForm ? "1" : "0";
      iconPerson.current.style.opacity = iconClasses;
      iconArrow.current.style.opacity = iconClasses;

      setShowForm((prev) => !prev);
      if (showForm && wait.current) {
        wait.current.textContent = "";
        return;
      }

      const waitText = "...";
      let delay = 0;
      for (const char of waitText) {
        wait.current.innerHTML += `<span class="text-transparent text-[30px]! h-full animate-[register-waiting_3s_linear__infinite]" style="animation-delay:0.${delay}s;">${char}</span>`;
        delay += 3;
      }
    }
  }

  return (
    <button
      className="bg-[linear-gradient(145deg,#3f3c94,#AC82F8)] w-[min(300px,70%)] p-[0_15px]! border border-[#8179BF] grid grid-cols-[auto_1fr_auto] justify-items-center items-center [&>span]:transition-opacity [&>span]:duration-500"
      onClick={handleClick}
      ref={registerBtn}
    >
      <span className="material-symbols-outlined text-3xl!" ref={iconPerson}>
        Person
      </span>
      <span className="text-2xl flex items-center">
        {textRegister} <span ref={wait}></span>
      </span>
      <span className="material-symbols-outlined text-3xl!" ref={iconArrow}>
        Chevron_Right
      </span>
    </button>
  );
}

type StartBtnProps = { setStartApp: Dispatch<SetStateAction<boolean>> };
function StartAppBtn({ setStartApp }: StartBtnProps) {
  return <button className="w-full" onClick={() => setStartApp(true)}></button>;
}

type RegisterFromProps = {
  setIsLogged: Dispatch<SetStateAction<boolean>>;
  i18n: TFunction<"home", undefined>;
};
function RegisterFrom({ setIsLogged, i18n }: RegisterFromProps) {
  const [typeForm, setTypeForm] = useState<"register" | "login">("register");

  return createPortal(
    <div className="bg-[#12121299] w-full h-full absolute top-0 flex justify-center items-center opacity-0 animate-[show-form_.5s_both]">
      <form className="bg-[#1d1d1d] w-[min(70%,450px)] p-[20px_13px]! rounded-xl flex flex-col gap-3 *:text-amber-50 *:text-center">
        <span className="text-3xl font-bold mb-1.5">{i18n(`userLogin.form.${typeForm}.type`)}</span>
        <div className="flex flex-col gap-2 [&>button]:bg-[#2a2a2a] [&>button]:p-2! [&>button]:rounded-md [&>button]:grid [&>button]:grid-cols-[auto,1fr]">
          <button>
            <span>{i18n("userLogin.form.withGoogle")}</span>
          </button>
          <button>
            <span>{i18n("userLogin.form.withApple")}</span>
          </button>
          <button>
            <span>{i18n("userLogin.form.withFacebook")}</span>
          </button>
        </div>
        <span className="w-full relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-1/2 z-0 before:bg-[#333a] before:p-[1px_50%]!">
          <span className="bg-[#1d1d1d] p-[0_10px]! relative z-10">{i18n("userLogin.form.secondOption")}</span>
        </span>
        <div>
          <label>
            <input type="text" />
          </label>
          <label>
            <input type="text" />
          </label>
          <label>
            <input type="text" />
          </label>
          <button></button>
        </div>
        <span>
          {i18n(`userLogin.form.${typeForm}.msgChangeType`)}{" "}
          <button>{i18n(`userLogin.form.${typeForm}.changeType`)}</button>
        </span>
      </form>
    </div>,
    root as HTMLDivElement
  );
}

export default UserLoggin;
