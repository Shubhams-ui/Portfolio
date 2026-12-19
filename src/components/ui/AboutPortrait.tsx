import { cn } from "@/lib/utils";

/**
 * Hand-drawn editorial portrait for the About Polaroid: Shubham at a desk with
 * a laptop, ringed by sketchbook doodles for AI, computer vision, neural
 * networks, software engineering and continuous learning. Inline SVG so it
 * costs no extra request and scales crisply at any size.
 */
export function AboutPortrait({ className }: { className?: string }) {
  const ink = "#1b1b1b";

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Hand-drawn portrait of Shubham sitting at a desk with a laptop, surrounded by sketched doodles of a neural network, an AI robot, a computer-vision eye, a code window and a learning flask."
      className={cn("block h-auto w-full", className)}
    >
      <defs>
        <pattern id="portrait-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(27,27,27,0.05)" strokeWidth="1" />
        </pattern>
        <clipPath id="portrait-flask">
          <path d="M340 201 L 352 201 L 362 226 C 364 232 360 236 354 236 L 338 236 C 332 236 328 232 330 226 Z" />
        </clipPath>
      </defs>

      {/* paper */}
      <rect width="400" height="300" fill="#fbf9f3" />
      <rect width="400" height="300" fill="url(#portrait-grid)" />

      {/* soft pastel washes */}
      <ellipse cx="204" cy="128" rx="112" ry="106" fill="#e6f0e3" />
      <circle cx="334" cy="62" r="50" fill="#fff3c9" opacity="0.9" />
      <ellipse cx="48" cy="236" rx="56" ry="40" fill="#fbe4e1" opacity="0.9" />
      <ellipse cx="346" cy="206" rx="46" ry="38" fill="#e0efe2" opacity="0.9" />

      {/* ---------- person ---------- */}
      <g>
        {/* tee */}
        <path
          d="M172 176 L 228 176 L 222 236 L 178 236 Z"
          fill="#17181c"
          stroke="#101114"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* neck */}
        <path
          d="M184 140 L 184 184 C 184 193 192 199 200 199 C 208 199 216 193 216 184 L 216 140 Z"
          fill="#c38d63"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M186 164 C 191 172 209 172 214 164"
          fill="none"
          stroke="#a06a45"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* blazer body */}
        <path
          d="M168 174 C 146 178 126 188 114 206 C 104 222 99 244 97 268 L 303 268 C 301 244 296 222 286 206 C 274 188 254 178 232 174 Z"
          fill="#202836"
          stroke="#151922"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M121 206 C 113 224 109 244 107 266"
          fill="none"
          stroke="#0f1219"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M279 206 C 287 224 291 244 293 266"
          fill="none"
          stroke="#0f1219"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* lapels */}
        <path
          d="M168 174 C 160 178 152 183 148 191 L 178 236 L 191 212 L 179 182 Z"
          fill="#2b3648"
          stroke="#151922"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M232 174 C 240 178 248 183 252 191 L 222 236 L 209 212 L 221 182 Z"
          fill="#2b3648"
          stroke="#151922"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* tee collar */}
        <path
          d="M175 178 C 184 195 216 195 225 178"
          fill="none"
          stroke="#0e0f13"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M177 179 C 185 193 215 193 223 179"
          fill="none"
          stroke="#333744"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* leaf pin */}
        <g transform="rotate(-16 232 193)">
          <path
            d="M223 193 C 227 187 236 185 241 187 C 238 194 230 197 223 193 Z"
            fill="#d3edd7"
            stroke={ink}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M225 193 C 229 191 233 190 238 189"
            fill="none"
            stroke={ink}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* ears */}
        <path
          d="M163 114 C 156 111 152 118 154 125 C 156 132 162 134 166 129"
          fill="#d19a70"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M158 119 C 156 122 157 126 160 128"
          fill="none"
          stroke={ink}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M237 114 C 244 111 248 118 246 125 C 244 132 238 134 234 129"
          fill="#d19a70"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M242 119 C 244 122 243 126 240 128"
          fill="none"
          stroke={ink}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* face */}
        <path
          d="M163 102 C 162 85 176 71 200 69 C 224 71 238 85 237 102 C 237 120 233 136 225 148 C 217 159 208 165 200 165 C 192 165 183 159 175 148 C 167 136 163 120 163 102 Z"
          fill="#d19a70"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <ellipse cx="174" cy="131" rx="9" ry="6" fill="#e2a37f" opacity="0.45" />
        <ellipse cx="226" cy="131" rx="9" ry="6" fill="#e2a37f" opacity="0.45" />

        {/* beard */}
        <path
          d="M160 110 C 158 124 162 139 170 150 C 178 160 189 167 200 167 C 211 167 222 160 230 150 C 238 139 242 124 240 110 C 237 123 232 132 225 138 C 218 143 210 145 200 145 C 190 145 182 143 175 138 C 168 132 163 123 160 110 Z"
          fill="#272120"
          stroke="#141110"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#6b5a4e" strokeWidth="1.2" strokeLinecap="round" opacity="0.55">
          <path d="M172 148 C 174 152 177 155 181 157" />
          <path d="M186 158 C 190 161 196 162 200 162" />
          <path d="M214 158 C 218 156 221 153 223 150" />
          <path d="M206 161 C 210 160 214 158 217 155" />
          <path d="M178 140 C 180 144 183 147 187 149" />
          <path d="M222 140 C 220 144 217 147 213 149" />
        </g>

        {/* mustache */}
        <path
          d="M183 143 C 187 137 195 136 200 140 C 205 136 213 137 217 143 C 210 141 205 141 200 143 C 195 141 190 141 183 143 Z"
          fill="#2a2321"
          stroke="#161211"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* lips */}
        <path
          d="M190 148 C 194 144.5 198 144.5 200 146.5 C 202 144.5 206 144.5 210 148 C 204 150 196 150 190 148 Z"
          fill="#a96a57"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M191 149 C 194 156 206 156 209 149 C 204 151 196 151 191 149 Z"
          fill="#bc7c64"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M196 152.5 C 199 153.4 203 153.4 205 152.5"
          fill="none"
          stroke="#d39a84"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* nose */}
        <path
          d="M200 112 C 198 120 197 127 197 131"
          fill="none"
          stroke={ink}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M193 121 C 190 127 190 133 193 136"
          fill="none"
          stroke={ink}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M207 121 C 210 127 210 133 207 136"
          fill="none"
          stroke={ink}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M190 136 C 192 139.5 197 140.5 200 139.5 C 203 140.5 208 139.5 210 136"
          fill="none"
          stroke={ink}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="194" cy="137" rx="2.3" ry="1.3" fill="#2c211c" />
        <ellipse cx="206" cy="137" rx="2.3" ry="1.3" fill="#2c211c" />

        {/* eyebrows */}
        <path
          d="M172 107 C 178 103 186 102 193 105"
          fill="none"
          stroke="#1c1817"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M208 105 C 215 102 223 103 228 107"
          fill="none"
          stroke="#1c1817"
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        {/* eyes */}
        <g>
          <path
            d="M173 119.5 C 177 115 186 115 191 119.5 C 186 123.4 177 123.4 173 119.5 Z"
            fill="#fffdf8"
            stroke={ink}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="182.4" cy="119.5" r="4.3" fill="#3d2b21" />
          <circle cx="182.4" cy="119.5" r="2" fill="#14100e" />
          <circle cx="183.8" cy="118" r="1.1" fill="#ffffff" />
          <path
            d="M172 116.4 C 177 112.7 187 112.7 192.5 116.4"
            fill="none"
            stroke={ink}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M177 125 C 181 126.3 187 126.3 190 125"
            fill="none"
            stroke={ink}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.3"
          />
        </g>
        <g>
          <path
            d="M209 119.5 C 214 115 223 115 227 119.5 C 223 123.4 214 123.4 209 119.5 Z"
            fill="#fffdf8"
            stroke={ink}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="217.6" cy="119.5" r="4.3" fill="#3d2b21" />
          <circle cx="217.6" cy="119.5" r="2" fill="#14100e" />
          <circle cx="219" cy="118" r="1.1" fill="#ffffff" />
          <path
            d="M207.5 116.4 C 213 112.7 223 112.7 228 116.4"
            fill="none"
            stroke={ink}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M210 125 C 213 126.3 219 126.3 223 125"
            fill="none"
            stroke={ink}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.3"
          />
        </g>

        {/* hair */}
        <path
          d="M158 110 C 146 104 138 91 139 77 C 130 63 137 44 152 36 C 155 23 170 14 185 19 C 195 8 217 8 227 17 C 242 10 260 20 264 37 C 275 48 275 68 266 82 C 270 94 263 104 250 109 C 247 101 241 95 234 93 C 232 99 224 101 217 97 C 211 93 205 91 200 94 C 194 97 186 99 180 95 C 174 91 168 93 165 99 C 161 104 160 108 158 110 Z"
          fill="#231f1e"
          stroke="#141110"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#5b4c42" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
          <path d="M159 64 C 169 49 187 45 200 54 C 212 43 233 46 245 60" />
          <path d="M168 46 C 181 34 200 33 214 42" />
          <path d="M175 79 C 184 69 194 69 201 77 C 209 67 221 69 230 79" />
          <path d="M147 74 C 155 64 165 63 172 69" />
          <path d="M243 83 C 251 76 259 78 263 85" />
        </g>
        <g fill="none" stroke="#f5ead8" strokeWidth="1.5" strokeLinecap="round" opacity="0.45">
          <path d="M184 29 C 195 22 208 22 220 29" />
          <path d="M235 31 C 243 33 250 39 255 46" />
        </g>
        <g fill="none" stroke="#141110" strokeWidth="2" strokeLinecap="round">
          <path d="M152 36 C 146 28 150 19 158 22" />
          <path d="M227 17 C 231 7 243 7 247 16" />
          <path d="M264 37 C 276 34 280 45 275 53" />
          <path d="M139 77 C 130 79 128 89 134 95" />
          <path d="M266 82 C 276 84 280 94 272 100" />
        </g>
        <path d="M159 104 L 169 101 L 166 122 L 159 116 Z" fill="#231f1e" />
        <path d="M241 104 L 231 101 L 234 122 L 241 116 Z" fill="#231f1e" />
      </g>

      {/* ---------- desk ---------- */}
      <path
        d="M10 258 C 110 253 280 262 390 256 L 390 300 L 10 300 Z"
        fill="#f4ecd9"
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="#d8c7a6" strokeWidth="1.3" strokeLinecap="round" opacity="0.8">
        <path d="M26 270 C 80 266 130 272 186 269" />
        <path d="M214 278 C 270 274 320 279 372 274" />
        <path d="M40 288 C 96 285 150 290 214 286" />
        <path d="M244 292 C 292 289 340 293 382 289" />
      </g>

      {/* plant */}
      <g transform="translate(10 8)">
        <g fill="#b7dcc0" stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
          <path d="M58 236 C 40 226 30 208 32 192 C 48 196 58 212 58 236 Z" />
          <path d="M58 232 C 76 224 86 206 86 190 C 70 194 60 210 58 232 Z" />
          <path d="M58 230 C 58 206 64 188 74 176 C 66 196 62 212 60 230 Z" />
        </g>
        <g fill="none" stroke={ink} strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
          <path d="M56 230 C 46 214 40 204 34 196" />
          <path d="M58 230 C 68 214 76 202 84 194" />
          <path d="M59 226 C 62 208 68 192 73 180" />
        </g>
        <path
          d="M42 236 L 76 236 L 72 258 L 46 258 Z"
          fill="#fedbda"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M41 236 L 77 236" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M48 244 L 70 244" stroke="#e0b3ae" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* mug */}
      <g>
        <path
          d="M286 236 L 310 236 L 307 256 C 306 258 304 258 302 258 L 294 258 C 292 258 290 258 289 256 Z"
          fill="#ffefb1"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M311 240 C 320 240 322 250 312 252"
          fill="none"
          stroke={ink}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M292 236 C 292 232 290 230 290 226"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M299 236 C 299 231 297 228 297 223"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M306 236 C 306 232 304 230 304 227"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* pencil */}
      <g transform="translate(14 0)">
        <path
          d="M90 251 L 122 244 L 123 248 L 91 255 Z"
          fill="#ffefb1"
          stroke={ink}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M90 251 L 81 252.5 L 91 255 Z"
          fill="#fffdf8"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M82.5 252.3 L 85 252 L 84 253.3 Z" fill={ink} />
        <path
          d="M122 244 L 126 243.2 L 127 247.2 L 123 248 Z"
          fill="#fedbda"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>

      {/* laptop */}
      <g>
        <ellipse cx="200" cy="288" rx="92" ry="7" fill="rgba(27,27,27,0.10)" />
        <g transform="rotate(-0.8 200 250)">
          <rect
            x="132"
            y="218"
            width="136"
            height="66"
            rx="8"
            fill="#dfece3"
            stroke={ink}
            strokeWidth="2.2"
          />
          <rect
            x="139"
            y="225"
            width="122"
            height="52"
            rx="5"
            fill="none"
            stroke={ink}
            strokeWidth="1"
            opacity="0.25"
          />
          <circle cx="200" cy="223.5" r="1.6" fill={ink} opacity="0.6" />
          <g transform="rotate(-3 165 246)">
            <rect
              x="148"
              y="234"
              width="34"
              height="24"
              rx="4"
              fill="#ffefb1"
              stroke={ink}
              strokeWidth="1.4"
            />
            <text
              x="165"
              y="251"
              textAnchor="middle"
              className="font-mono"
              fontSize="12"
              fontWeight="700"
              fill={ink}
            >
              &lt;/&gt;
            </text>
          </g>
          <g transform="translate(244 255)">
            <circle r="10" fill="#fedbda" stroke={ink} strokeWidth="1.4" />
            <path
              d="M0 -5.5 C .8 -2.2 2 -1 5.2 0 C 2 1 0.8 2.2 0 5.5 C -.8 2.2 -2 1 -5.2 0 C -2 -1 -.8 -2.2 0 -5.5 Z"
              fill="#fffdf8"
              stroke={ink}
              strokeWidth="1"
            />
          </g>
        </g>
        <path
          d="M118 284 C 154 288 246 288 282 284 L 278 293 L 122 293 Z"
          fill="#d6d1c4"
          stroke={ink}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M188 287.5 C 196 288.5 204 288.5 212 287.5"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      {/* ---------- doodles ---------- */}

      {/* neural network */}
      <g>
        <circle cx="62" cy="58" r="41" fill="#fff3c9" opacity="0.85" />
        <g stroke={ink} strokeWidth="1.1" opacity="0.5">
          <line x1="34" y1="36" x2="62" y2="34" />
          <line x1="34" y1="36" x2="62" y2="58" />
          <line x1="34" y1="36" x2="62" y2="82" />
          <line x1="34" y1="58" x2="62" y2="34" />
          <line x1="34" y1="58" x2="62" y2="58" />
          <line x1="34" y1="58" x2="62" y2="82" />
          <line x1="34" y1="80" x2="62" y2="34" />
          <line x1="34" y1="80" x2="62" y2="58" />
          <line x1="34" y1="80" x2="62" y2="82" />
          <line x1="62" y1="34" x2="90" y2="46" />
          <line x1="62" y1="34" x2="90" y2="70" />
          <line x1="62" y1="58" x2="90" y2="46" />
          <line x1="62" y1="58" x2="90" y2="70" />
          <line x1="62" y1="82" x2="90" y2="46" />
          <line x1="62" y1="82" x2="90" y2="70" />
        </g>
        <g stroke={ink} strokeWidth="1.6">
          <circle cx="34" cy="36" r="4.4" fill="#d3edd7" />
          <circle cx="34" cy="58" r="4.4" fill="#d3edd7" />
          <circle cx="34" cy="80" r="4.4" fill="#d3edd7" />
          <circle cx="62" cy="34" r="4.4" fill="#ffefb1" />
          <circle cx="62" cy="58" r="4.4" fill="#ffefb1" />
          <circle cx="62" cy="82" r="4.4" fill="#ffefb1" />
          <circle cx="90" cy="46" r="4.4" fill="#fedbda" />
          <circle cx="90" cy="70" r="4.4" fill="#fedbda" />
        </g>
        <text
          x="62"
          y="110"
          textAnchor="middle"
          className="handwritten"
          fontSize="15"
          fill={ink}
          transform="rotate(-2 62 106)"
        >
          neural nets
        </text>
      </g>

      {/* AI robot */}
      <g>
        <circle cx="344" cy="56" r="38" fill="#fbe4e1" opacity="0.9" />
        <line x1="344" y1="46" x2="344" y2="36" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        <circle cx="344" cy="33" r="3.2" fill="#ffefb1" stroke={ink} strokeWidth="1.6" />
        <rect
          x="319"
          y="52"
          width="7"
          height="12"
          rx="2.5"
          fill="#ffefb1"
          stroke={ink}
          strokeWidth="1.6"
        />
        <rect
          x="362"
          y="52"
          width="7"
          height="12"
          rx="2.5"
          fill="#ffefb1"
          stroke={ink}
          strokeWidth="1.6"
        />
        <rect
          x="326"
          y="44"
          width="36"
          height="28"
          rx="9"
          fill="#fffdf8"
          stroke={ink}
          strokeWidth="2.2"
        />
        <circle cx="338" cy="56" r="2.6" fill={ink} />
        <circle cx="350" cy="56" r="2.6" fill={ink} />
        <circle cx="332" cy="61" r="2.4" fill="#fedbda" opacity="0.9" />
        <circle cx="356" cy="61" r="2.4" fill="#fedbda" opacity="0.9" />
        <path
          d="M339 63 C 342 66 346 66 349 63"
          fill="none"
          stroke={ink}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="344"
          y="104"
          textAnchor="middle"
          className="handwritten"
          fontSize="18"
          fill={ink}
          transform="rotate(2 344 99)"
        >
          ai
        </text>
      </g>

      {/* computer vision eye */}
      <g>
        <ellipse cx="52" cy="152" rx="38" ry="34" fill="#e0efe2" opacity="0.95" />
        <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 138 V 128 H 37" />
          <path d="M67 128 H 78 V 138" />
          <path d="M78 166 V 176 H 67" />
          <path d="M37 176 H 26 V 166" />
        </g>
        <path
          d="M36 152 C 42 142 62 142 68 152 C 62 162 42 162 36 152 Z"
          fill="#fffdf8"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="152" r="6" fill="#9cc79a" stroke={ink} strokeWidth="1.6" />
        <circle cx="52" cy="152" r="2.7" fill={ink} />
        <circle cx="53.8" cy="150.2" r="1.3" fill="#ffffff" />
        <text
          x="52"
          y="194"
          textAnchor="middle"
          className="handwritten"
          fontSize="15"
          fill={ink}
          transform="rotate(2 52 190)"
        >
          vision
        </text>
      </g>

      {/* code window */}
      <g>
        <circle cx="350" cy="152" r="39" fill="#d3edd7" opacity="0.95" />
        <g transform="rotate(1.5 350 150)">
          <rect
            x="320"
            y="126"
            width="62"
            height="44"
            rx="6"
            fill="#fffdf8"
            stroke={ink}
            strokeWidth="2.2"
          />
          <line x1="320" y1="137" x2="382" y2="137" stroke={ink} strokeWidth="1.6" />
          <circle cx="327" cy="131.5" r="2.2" fill="#fedbda" stroke={ink} strokeWidth="0.8" />
          <circle cx="334" cy="131.5" r="2.2" fill="#ffefb1" stroke={ink} strokeWidth="0.8" />
          <circle cx="341" cy="131.5" r="2.2" fill="#d3edd7" stroke={ink} strokeWidth="0.8" />
          <text
            x="351"
            y="160"
            textAnchor="middle"
            className="font-mono"
            fontSize="13"
            fontWeight="700"
            fill={ink}
          >
            &lt;/&gt;
          </text>
          <line
            x1="330"
            y1="150"
            x2="338"
            y2="150"
            stroke={ink}
            strokeWidth="1.4"
            opacity="0.35"
            strokeLinecap="round"
          />
          <line
            x1="364"
            y1="150"
            x2="372"
            y2="150"
            stroke={ink}
            strokeWidth="1.4"
            opacity="0.35"
            strokeLinecap="round"
          />
        </g>
        <text
          x="351"
          y="186"
          textAnchor="middle"
          className="handwritten"
          fontSize="16"
          fill={ink}
          transform="rotate(-2 351 183)"
        >
          build
        </text>
      </g>

      {/* learning flask */}
      <g>
        <circle cx="346" cy="220" r="30" fill="#fff3c9" opacity="0.9" />
        <rect
          x="340"
          y="192"
          width="12"
          height="9"
          rx="2"
          fill="#fffdf8"
          stroke={ink}
          strokeWidth="2"
        />
        <path
          d="M340 201 L 352 201 L 362 226 C 364 232 360 236 354 236 L 338 236 C 332 236 328 232 330 226 Z"
          fill="#fffdf8"
        />
        <g clipPath="url(#portrait-flask)">
          <path
            d="M326 220 C 334 216 342 224 350 220 C 356 217 362 218 366 221 L 366 240 L 326 240 Z"
            fill="#fedbda"
          />
          <path
            d="M326 220 C 334 216 342 224 350 220 C 356 217 362 218 366 221"
            fill="none"
            stroke={ink}
            strokeWidth="1.4"
          />
          <circle cx="342" cy="228" r="2.2" fill="#fffdf8" stroke={ink} strokeWidth="1" />
          <circle cx="350" cy="231" r="1.6" fill="#fffdf8" stroke={ink} strokeWidth="1" />
        </g>
        <path
          d="M340 201 L 352 201 L 362 226 C 364 232 360 236 354 236 L 338 236 C 332 236 328 232 330 226 Z"
          fill="none"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="345" cy="212" r="2.2" fill="none" stroke={ink} strokeWidth="1.2" />
        <circle cx="352" cy="205" r="1.6" fill="none" stroke={ink} strokeWidth="1.2" />
        <circle cx="346" cy="197" r="1.4" fill="none" stroke={ink} strokeWidth="1.2" />
        <text x="346" y="254" textAnchor="middle" className="handwritten" fontSize="15" fill={ink}>
          learn
        </text>
      </g>

      {/* sparkles */}
      <g fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round">
        <path d="M118 30 v 8 M114 34 h 8" opacity="0.6" />
        <path
          d="M286 36 c 1.4 3 2.6 4.2 5.8 5.2 -3.2 1 -4.4 2.2 -5.8 5.2 -1.4 -3 -2.6 -4.2 -5.8 -5.2 3.2 -1 4.4 -2.2 5.8 -5.2 Z"
          fill="#ffefb1"
          opacity="0.9"
        />
        <path
          d="M24 112 c 1.2 2.5 2.2 3.5 4.8 4.4 -2.6 .8 -3.6 1.8 -4.8 4.4 -1.2 -2.6 -2.2 -3.6 -4.8 -4.4 2.6 -.9 3.6 -1.9 4.8 -4.4 Z"
          fill="#fedbda"
          opacity="0.9"
        />
        <circle cx="390" cy="118" r="1.8" fill={ink} stroke="none" opacity="0.5" />
        <circle cx="106" cy="196" r="1.6" fill={ink} stroke="none" opacity="0.4" />
        <path d="M384 190 v 6 M381 193 h 6" opacity="0.5" />
      </g>
    </svg>
  );
}
