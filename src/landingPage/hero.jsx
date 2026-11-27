import Screen from "../assets/screen.webp";
import {useSubmission} from "../customHooks/useSubmission.js";
const Hero = () => {
    useSubmission();
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center px-4 pt-10 py-20 sm:pt-25 sm:pb-20">
            <div className="rounded-full bg-[#111111] text-base p-3  border border-[#8b5cf6] mb-4 flex items-center gap-2" >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-center text-sm font-semibold text-primary rounded-full">
                    V1.0 In Development
                </p>
            </div>
            <h1 className="text-center text-2xl sm:text-5xl font-bold text-white leading-10 sm:leading-15 ">
                Master The Art of Debbugging with Practibug.
                <br/> 
                <span className="text-primary">Launching Soon!</span>
            </h1>
            <div className="w-full md:max-w-125 mt-6 flex flex-col sm:flex-row gap-4 p-6 border border-gray-600 rounded-xl bg-[#111111]">
                <form id="notifyForm" className="flex flex-col sm:flex-row gap-4 w-full items-center justify-center">
                    <input id="notifyEmail" type="email" placeholder="engineer@company.com" className="bg-[#111111] text-white placeholder:text-[#7D7298] border border-[#8b5cf6] rounded-xl py-2 px-6 focus:outline-none focus:ring-2 focus:ring-primary w-full"></input>
                <button type="submit" className="w-46 md:w-62.5 bg-primary justify-center text-white rounded-xl py-2 px-6  bg-purple-600 transition-colors duration-300 flex items-center gap-2 hover:bg-purple-700">
                    Notify Me
                    <svg fill="#ffffff" height="16px" width="16px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 611.999 611.999" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <g> <path d="M570.107,500.254c-65.037-29.371-67.511-155.441-67.559-158.622v-84.578c0-81.402-49.742-151.399-120.427-181.203 C381.969,34,347.883,0,306.001,0c-41.883,0-75.968,34.002-76.121,75.849c-70.682,29.804-120.425,99.801-120.425,181.203v84.578 c-0.046,3.181-2.522,129.251-67.561,158.622c-7.409,3.347-11.481,11.412-9.768,19.36c1.711,7.949,8.74,13.626,16.871,13.626 h164.88c3.38,18.594,12.172,35.892,25.619,49.903c17.86,18.608,41.479,28.856,66.502,28.856 c25.025,0,48.644-10.248,66.502-28.856c13.449-14.012,22.241-31.311,25.619-49.903h164.88c8.131,0,15.159-5.676,16.872-13.626 C581.586,511.664,577.516,503.6,570.107,500.254z M484.434,439.859c6.837,20.728,16.518,41.544,30.246,58.866H97.32 c13.726-17.32,23.407-38.135,30.244-58.866H484.434z M306.001,34.515c18.945,0,34.963,12.73,39.975,30.082 c-12.912-2.678-26.282-4.09-39.975-4.09s-27.063,1.411-39.975,4.09C271.039,47.246,287.057,34.515,306.001,34.515z M143.97,341.736v-84.685c0-89.343,72.686-162.029,162.031-162.029s162.031,72.686,162.031,162.029v84.826 c0.023,2.596,0.427,29.879,7.303,63.465H136.663C143.543,371.724,143.949,344.393,143.97,341.736z M306.001,577.485 c-26.341,0-49.33-18.992-56.709-44.246h113.416C355.329,558.493,332.344,577.485,306.001,577.485z"></path> <path d="M306.001,119.235c-74.25,0-134.657,60.405-134.657,134.654c0,9.531,7.727,17.258,17.258,17.258 c9.531,0,17.258-7.727,17.258-17.258c0-55.217,44.923-100.139,100.142-100.139c9.531,0,17.258-7.727,17.258-17.258 C323.259,126.96,315.532,119.235,306.001,119.235z"></path> </g> </g> </g> </g></svg>
                </button>
                </form>
            </div>
             <div id="notifyMessage" role="status" aria-live="polite" className="text-sm text-green-500 p-3"></div>
            <div className="flex justify-center items-center" >
             <img src={Screen} alt="hero" className="mt-6 w-full max-w-200 rounded-xl border border-gray-600" />
            </div>
        </div>
    );
};

export default Hero;