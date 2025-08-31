document.addEventListener('DOMContentLoaded',()=>{
    const taskinput=document.querySelector('#input')
    const addtaskbtn=document.getElementById('addtask-btn')
    const tasklist=document.getElementById('tasklists')
    const progress=document.getElementById('progress')
    const number=document.getElementById('numbers')
    const emptyimage=document.querySelector('.empty-image')
    const width=document.querySelector('.todo-container')

    const toggleEmptyState=()=>{
        emptyimage.style.display=tasklist.children.length === 0 ? 'block' : 'none';
        width.style.width=tasklist.children.length>0 ? '100%' : '50%';
    }

    const updateprogress=(checkcompletion=true)=>{
        const totaltasks=tasklist.children.length;
        const completedtask=tasklist.querySelectorAll('.checkbox:checked').length
        progress.style.width=totaltasks ? `${(completedtask/totaltasks)*100}%` : '0%';
        number.textContent=`${completedtask} / ${totaltasks}`

        if(checkcompletion && totaltasks>0 && completedtask===totaltasks)
        {
            Confetti();
        }
    }
    const savetolocal=()=>{
        const task=Array.from(document.querySelectorAll('li')).map(li=>({
            text:li.querySelector('span').textContent,
            completed:li.querySelector('.checkbox').checked

        }))
        localStorage.setItem('task',JSON.stringify(task))
    }

    const loadtask=()=>{
        const savedtask=JSON.parse(localStorage.getItem('task')) || []
        savedtask.forEach(({text,completed}) => addTask(null,text,completed,false));
        toggleEmptyState();
        updateprogress();
    }
    const addTask=(e,text,completed=false,checkcompletion=true)=>{
        if (e) e.preventDefault(); 
        const tasktext=text || taskinput.value.trim();
        if(!tasktext){
            return;
        }
        const li=document.createElement('li')
        li.innerHTML=`<input type="checkbox" class="checkbox" ${completed ? 'checked': '' } />
        <span>${tasktext}</span>
        <div class="taskbttns">
        <button class="editbtn"><i class="fa-solid fa-pen"></i></button>
        <button class="deletebtn"><i class="fa-solid fa-trash"></i></button>
        </div>`

        const checkbox=li.querySelector('.checkbox')
        const editbtn=li.querySelector('.editbtn')

        if(completed){
            li.classList.add('completed')
            editbtn.disabled=true;
            editbtn.style.opacity='0.5'
            editbtn.style.pointerEvents='none'
        }

        checkbox.addEventListener('change',()=>{
            const isChecked=checkbox.checked;
            li.classList.toggle('completed',isChecked)
            editbtn.disabled=isChecked;
            editbtn.style.opacity=isChecked ? '0.5' : '1'
            editbtn.style.pointerEvents=isChecked ? 'none' : 'auto'
            updateprogress();
            savetolocal();
        })
        editbtn.addEventListener('click',()=>{
            if(!checkbox.checked){
                taskinput.value=li.querySelector('span').textContent;
                li.remove()
                toggleEmptyState();
                updateprogress(false);
                savetolocal();
            }
        })
         li.querySelector('.deletebtn').addEventListener('click',()=>{
            li.remove();
            toggleEmptyState();
            updateprogress();
            savetolocal();
        })
        tasklist.appendChild(li);
        taskinput.value="";
        toggleEmptyState();
        updateprogress(checkcompletion);
        savetolocal();
    }   

addtaskbtn.addEventListener('click',(e)=>addTask(e));
taskinput.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'){
        e.preventDefault();
        addTask();
    }

})
loadtask();
})
const Confetti=()=>{
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}
