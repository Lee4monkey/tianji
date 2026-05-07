"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FengshuiFormProps {
  onSubmit: (data: any) => void;
  loading?: boolean;
}

const facingOptions = ["北", "东北", "东", "东南", "南", "西南", "西", "西北"];
const shapeOptions = ["方正", "长方形", "L形", "三角形", "圆形", "不规则"];
const roomOptions = ["客厅", "卧室", "厨房", "卫生间", "书房", "大门"];
const issueOptions = ["缺角", "穿堂", "横梁", "尖角", "阴暗", "门冲"];

export default function FengshuiForm({ onSubmit, loading }: FengshuiFormProps) {
  const [facing, setFacing] = useState("");
  const [shape, setShape] = useState("");
  const [floor, setFloor] = useState("");
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  const [roomDirections, setRoomDirections] = useState<Record<string, string>>({});
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

  const toggleRoom = (room: string) => {
    setSelectedRooms(prev =>
      prev.includes(room) ? prev.filter(r => r !== room) : [...prev, room]
    );
  };

  const toggleIssue = (issue: string) => {
    setSelectedIssues(prev =>
      prev.includes(issue) ? prev.filter(i => i !== issue) : [...prev, issue]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rooms = selectedRooms.map(room => `${room}-${roomDirections[room] || "南"}`);
    onSubmit({
      facing,
      shape,
      floor: floor ? parseInt(floor) : undefined,
      rooms,
      issues: selectedIssues,
    });
  };

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="border-classical p-6 sm:p-8">
        {/* 标题 */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="text-3xl sm:text-4xl text-gold mb-2">🏠</div>
          <h2 className="text-xl sm:text-2xl font-serif text-gold">风水勘察</h2>
          <p className="text-gray-500 text-xs sm:text-sm mt-2">填写房屋信息，获取风水分析</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 房屋朝向 */}
          <div>
            <label className="block text-gold text-sm mb-3 font-serif">房屋朝向（大门朝向）</label>
            <div className="grid grid-cols-4 gap-2">
              {facingOptions.map(dir => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => setFacing(dir)}
                  className={`py-2 sm:py-3 text-xs sm:text-sm border transition-all ${
                    facing === dir
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-ink-border text-gray-400 hover:border-gold/50"
                  }`}
                >
                  {dir}
                </button>
              ))}
            </div>
          </div>

          {/* 户型形状 */}
          <div>
            <label className="block text-gold text-sm mb-3 font-serif">户型形状</label>
            <div className="grid grid-cols-3 gap-2">
              {shapeOptions.map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShape(s)}
                  className={`py-2 sm:py-3 text-xs sm:text-sm border transition-all ${
                    shape === s
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-ink-border text-gray-400 hover:border-gold/50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 楼层 */}
          <div>
            <label className="block text-gold text-sm mb-3 font-serif">楼层（选填）</label>
            <input
              type="number"
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              placeholder="如：6"
              min="1"
              max="100"
              className="w-full px-4 py-3 bg-ink border border-ink-border text-white focus:border-gold"
            />
          </div>

          {/* 房间位置 */}
          <div>
            <label className="block text-gold text-sm mb-3 font-serif">房间位置（可多选）</label>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {roomOptions.map(room => (
                <button
                  key={room}
                  type="button"
                  onClick={() => toggleRoom(room)}
                  className={`py-2 text-xs sm:text-sm border transition-all ${
                    selectedRooms.includes(room)
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-ink-border text-gray-400 hover:border-gold/50"
                  }`}
                >
                  {room}
                </button>
              ))}
            </div>

            {/* 已选房间的方位 */}
            {selectedRooms.length > 0 && (
              <div className="space-y-2 mt-3 p-3 border border-ink-border">
                <p className="text-gray-400 text-xs mb-2">请为每个房间选择方位：</p>
                {selectedRooms.map(room => (
                  <div key={room} className="flex items-center gap-2">
                    <span className="text-gold text-sm w-16">{room}：</span>
                    <select
                      value={roomDirections[room] || ""}
                      onChange={(e) => setRoomDirections(prev => ({ ...prev, [room]: e.target.value }))}
                      className="flex-1 px-3 py-1.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
                    >
                      <option value="">选择方位</option>
                      {facingOptions.map(dir => (
                        <option key={dir} value={dir}>{dir}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 已知问题 */}
          <div>
            <label className="block text-gold text-sm mb-3 font-serif">已知问题（可多选）</label>
            <div className="grid grid-cols-3 gap-2">
              {issueOptions.map(issue => (
                <button
                  key={issue}
                  type="button"
                  onClick={() => toggleIssue(issue)}
                  className={`py-2 text-xs sm:text-sm border transition-all ${
                    selectedIssues.includes(issue)
                      ? "border-red-500/50 bg-red-500/10 text-red-400"
                      : "border-ink-border text-gray-400 hover:border-gold/50"
                  }`}
                >
                  {issue}
                </button>
              ))}
            </div>
          </div>

          {/* 提交按钮 */}
          <motion.button
            type="submit"
            disabled={loading || !facing || !shape}
            className="w-full mt-6 px-6 py-3 sm:py-4 btn-gold font-serif text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                勘察中...
              </span>
            ) : (
              "开始勘察"
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
