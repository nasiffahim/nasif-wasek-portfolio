import React, { useEffect, useState } from "react";

// Custom SVG Icons for Technologies
const TechIcons = {
  HTML5: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="w-8 h-8"
    >
      <path fill="#E44D26" d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.438L1.5 0z" />
      <path fill="#F16529" d="M12 22.09l6.93-1.969 1.63-18.285H12v20.254z" />
      <path fill="#EBEBEB" d="M12 9.37H7.205l-.258-2.89H12V3.64H4.5l.68 7.6H12v-1.87z" />
      <path fill="#fff" d="M12 14.63l-4.152-1.152-.265-2.98H6.9l.407 4.555 4.693 1.3v-1.723z" />
    </svg>
  ),

  CSS3: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="w-8 h-8"
    >
      <path fill="#1572B6" d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.438L1.5 0z" />
      <path fill="#33A9DC" d="M12 22.09l6.93-1.969 1.63-18.285H12v20.254z" />
      <path
        fill="#fff"
        d="M12 9.37H7.205l-.258-2.89H12V3.64H4.5l.68 7.6H12v-1.87zM12 14.63l-4.152-1.152-.265-2.98H6.9l.407 4.555 4.693 1.3v-1.723z"
      />
      <path
        fill="#EBEBEB"
        d="M12 9.37v1.87h4.795l-.258 2.98L12 14.63v1.723l4.693-1.3.407-4.555H12z"
      />
    </svg>
  ),
  JavaScript: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#F7DF1E" d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
    </svg>
  ),
  React: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#61DAFB" d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.36-.034-.47 0-.915.01-1.36.034.44-.572.895-1.096 1.36-1.564zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.36.034.47 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.36 1.565-.455-.47-.91-.993-1.36-1.565z"/>
    </svg>
  ),
  Tailwind: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#06B6D4" d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/>
    </svg>
  ),
  Node: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#339933" d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.272-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"/>
    </svg>
  ),
  Express: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#000000" d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957c-2.864 1.807-6.924.634-8.861-2.424l-.043-.089A6.308 6.308 0 01.002 11.576zm8.65-5.484c2.863-1.154 6.319.201 7.14 3.146H1.116c.201-1.4 1.061-2.864 2.317-3.75a5.417 5.417 0 015.219.604z"/>
    </svg>
  ),
  Python: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#3776ab" d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/>
    </svg>
  ),
  MongoDB: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#47A248" d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/>
    </svg>
  ),
  MySQL: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#4479A1" d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H.082c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 1.72.384 3.564.438 5.53zm2.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L2.71 14.615h.91l1.081 2.977c.166.440.334.901.503 1.383h.008c.135-.564.283-1.133.447-1.71l.663-2.65h.8zm8.869 4.08h-.84c-.473-2.665-1.139-4.2-1.918-4.61-.135-.09-.344-.134-.61-.134-.24 0-.494.044-.762.132v.493c.135-.017.237-.026.307-.026.418 0 .61.132.61.397 0 .287-.146.689-.44 1.203-.295.514-.634 1.05-1.018 1.608-.12.18-.22.34-.297.48h3.097v.457H9.807c-.21-.863-.18-1.608.088-2.235.191-.448.482-.935.874-1.462.391-.526.695-.992.912-1.398.134-.254.201-.46.201-.617 0-.414-.273-.62-.82-.62a1.71 1.71 0 00-.911.274v-.493c.342-.194.718-.29 1.129-.29.802 0 1.204.307 1.204.92 0 .436-.178.986-.533 1.65-.355.664-.82 1.307-1.395 1.929-.575.622-.965 1.218-1.171 1.788h4.937zm3.693 0h-.84c-.473-2.665-1.139-4.2-1.918-4.61-.135-.09-.344-.134-.61-.134-.24 0-.494.044-.762.132v.493c.135-.017.237-.026.307-.026.418 0 .61.132.61.397 0 .287-.146.689-.44 1.203-.295.514-.634 1.05-1.018 1.608-.12.18-.22.34-.297.48h3.097v.457h-4.186c-.21-.863-.18-1.608.088-2.235.191-.448.482-.935.874-1.462.391-.526.695-.992.912-1.398.134-.254.201-.46.201-.617 0-.414-.273-.62-.82-.62a1.71 1.71 0 00-.911.274v-.493c.342-.194.718-.29 1.129-.29.802 0 1.204.307 1.204.92 0 .436-.178.986-.533 1.65-.355.664-.82 1.307-1.395 1.929-.575.622-.965 1.218-1.171 1.788h4.937z"/>
      <path fill="#F29111" d="M23.62 7.474c-.5-.85-1.58-1.398-2.756-1.398-1.675 0-2.756.948-2.756 2.474 0 1.525 1.081 2.474 2.756 2.474 1.176 0 2.256-.547 2.756-1.398.36-.613.36-1.54 0-2.152zM21.96 9.88c-.89 0-1.61-.72-1.61-1.61s.72-1.61 1.61-1.61 1.61.72 1.61 1.61-.72 1.61-1.61 1.61z"/>
    </svg>
  ),
  Git: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#F05032" d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.721.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0L23.546 13.12c.603-.603.603-1.582 0-2.189"/>
    </svg>
  ),
  VSCode: () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path fill="#007ACC" d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
    </svg>
  ),
  Figma: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="w-8 h-8"
    >
      <path fill="#F24E1E" d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491z" />
      <path fill="#FF7262" d="M11.264 17.471c0 2.476-2.013 4.49-4.49 4.49s-4.49-2.014-4.49-4.49 2.013-4.49 4.49-4.49h4.49v4.49z" />
      <path fill="#1ABCFE" d="M11.264 0v8.981H6.774c-2.477 0-4.49-2.015-4.49-4.49S4.297 0 6.774 0h4.49z" />
      <path fill="#0ACF83" d="M11.264 12.981H6.774c-2.477 0-4.49-2.015-4.49-4.49s2.013-4.49 4.49-4.49h4.49v8.98z" />
      <circle fill="#A259FF" cx="15.852" cy="12.981" r="4.49" />
    </svg>
  ),

  WordPress: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="w-8 h-8"
    >
      <path
        fill="#21759B"
        d="M12 0C5.383 0 0 5.383 0 12c0 4.868 2.89 9.075 7.042 11.026L1.793 6.825c1.537-2.658 4.437-4.44 7.735-4.44h.007l2.465 6.732-2.31 6.942L3.829 5.165c1.383-2.16 3.842-3.607 6.616-3.607 3.602 0 6.736 2.208 8.11 5.36.394 1.103.394 2.309 0 3.412-.615 1.654-1.436 3.154-2.41 4.564l-3.9-11.61.001.014h-.001z"
      />
    </svg>
  ),
};

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    { name: "HTML5", category: "Frontend", proficiency: 90, Icon: TechIcons.HTML5 },
    { name: "CSS3", category: "Frontend", proficiency: 85, Icon: TechIcons.CSS3 },
    { name: "JavaScript", category: "Frontend", proficiency: 88, Icon: TechIcons.JavaScript },
    { name: "React.js", category: "Frontend", proficiency: 85, Icon: TechIcons.React },
    { name: "Tailwind CSS", category: "Frontend", proficiency: 82, Icon: TechIcons.Tailwind },
    
    { name: "Node.js", category: "Backend", proficiency: 80, Icon: TechIcons.Node },
    { name: "Express.js", category: "Backend", proficiency: 78, Icon: TechIcons.Express },
    { name: "Python", category: "Backend", proficiency: 75, Icon: TechIcons.Python },
    
    { name: "MongoDB", category: "Database", proficiency: 80, Icon: TechIcons.MongoDB },
    { name: "MySQL", category: "Database", proficiency: 75, Icon: TechIcons.MySQL },
    
    { name: "Git & GitHub", category: "Tools", proficiency: 85, Icon: TechIcons.Git },
    { name: "VS Code", category: "Tools", proficiency: 90, Icon: TechIcons.VSCode },
    { name: "Figma", category: "Tools", proficiency: 70, Icon: TechIcons.Figma },
    { name: "WordPress", category: "Tools", proficiency: 72, Icon: TechIcons.WordPress },
  ];

  const categories = ["all", "Frontend", "Backend", "Database", "Tools"];

  const filteredSkills = activeCategory === "all" 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const categoryColors = {
    all: "text-green-400 border-green-400",
    Frontend: "text-blue-400 border-blue-400",
    Backend: "text-orange-400 border-orange-400", 
    Database: "text-purple-400 border-purple-400",
    Tools: "text-yellow-400 border-yellow-400"
  };

  return (
    <div className="relative p-8 lg:p-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden min-h-screen">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-20 animate-float-random"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
        
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
      </div>

      {/* Section Title */}
      <div className="text-center mb-12 relative z-10">
        <h2
          className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            My Technical
          </span>{" "}
          <span className="text-white">Skills</span>
        </h2>
        <p className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-200 transform ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}>
          A comprehensive overview of my technical expertise across various domains
        </p>
      </div>

      {/* Category Filter */}
      <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-300 transform ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full border-2 font-medium transition-all duration-300 hover:scale-105 ${
              activeCategory === category
                ? categoryColors[category] + " bg-white/10"
                : "text-gray-400 border-gray-600 hover:text-white hover:border-gray-400"
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto relative z-10">
        {filteredSkills.map((skill, index) => (
          <div
            key={`${skill.name}-${activeCategory}`}
            className={`group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:border-green-400/50 hover:shadow-lg hover:shadow-green-400/20 hover:scale-105 transition-all duration-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: `${index * 0.1}s` }}
          >
            {/* Skill Icon */}
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-slate-900/80 rounded-xl group-hover:bg-slate-900 transition-colors duration-300">
                <skill.Icon />
              </div>
            </div>

            {/* Skill Name */}
            <h3 className="text-lg font-semibold text-center mb-3 group-hover:text-green-400 transition-colors duration-300">
              {skill.name}
            </h3>

            {/* Category Badge */}
            <div className="flex justify-center mb-4">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-slate-700/50 text-gray-300 border border-slate-600">
                {skill.category}
              </span>
            </div>

            {/* Proficiency Bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Proficiency</span>
                <span className="text-green-400 font-semibold">{skill.proficiency}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.proficiency}%` : "0%",
                    transitionDelay: `${index * 0.1 + 0.5}s`
                  }}
                ></div>
              </div>
            </div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        ))}
      </div>

      {/* Skills Summary Stats */}
      <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto transition-all duration-1000 delay-700 transform ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}>
        {[
          { label: "Frontend Skills", count: skills.filter(s => s.category === "Frontend").length, color: "text-blue-400" },
          { label: "Backend Skills", count: skills.filter(s => s.category === "Backend").length, color: "text-orange-400" },
          { label: "Database Skills", count: skills.filter(s => s.category === "Database").length, color: "text-purple-400" },
          { label: "Tools & Others", count: skills.filter(s => s.category === "Tools").length, color: "text-yellow-400" }
        ].map((stat, index) => (
          <div key={index} className="text-center bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
            <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.count}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float-random {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
            opacity: 0.2;
          }
          75% {
            transform: translateY(-20px) translateX(15px);
            opacity: 0.4;
          }
        }
        .animate-float-random {
          animation: float-random 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}